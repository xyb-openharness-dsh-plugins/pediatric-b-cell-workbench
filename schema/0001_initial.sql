/* 儿童侵袭性成熟 B 细胞淋巴瘤（Pediatric Aggressive Mature B-Cell Lymphomas · 小童淋宝 PedBcellPal · NCCN #65）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患儿家长/照护者视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * 儿童成熟 B 细胞淋巴瘤数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分期推算类、危险度推算类或入选资格类列名；
 *   B. WHO 5th 病理免疫组化与 FISH（MYC/t(8;14)/BCL2/BCL6/11q/9p24.1）、IPNHLSS 分期、FAB/LMB 分组及 PET-CT Deauville 结论仅原话照录，工作台绝不推算；
 *   C. 9 大分组 21 项核心指标（含 DEAUVILLE_SCORE / CSF_CNS_GRADE / MUCOSITIS_GRADE 离散散点）仅存客观测量值与自带参考区间；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 伯基特淋巴瘤 Stage III · FAB/LMB Group B / PMBCL Stage III · DA-EPOCH-R 免放疗）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 确诊或预减瘤/启治锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「COP 预减瘤与 R-COPADM 免疫化疗起点」「DA-EPOCH-R 6 周期免放疗起点」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- 9大随访分组 key
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（连续曲线） / dots（离散散点，不连折线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct / abs
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE / Lugano / Cairo-Bishop 条目，无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 首诊TLS/COP减瘤 / R-COPADM诱导 / R-CYM巩固 / DA-EPOCH-R滴定 / 结疗后免疫重建
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本
  unit          TEXT,
  ref_low       REAL,            -- 报告自带参考下限
  ref_high      REAL,            -- 报告自带参考上限
  method        TEXT,            -- 18F-FDG PET-CT / 冰浴酶法尿酸 / HPLC-MS MTX血药浓度 / 流式细胞术 / ctDNA NGS / 心脏超声
  org           TEXT,            -- 检验/影像机构或「家长自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、儿童侵袭性成熟 B 细胞淋巴瘤专属临床实体（7） ---------- */

/* 1. 病理免疫组化、FISH 分子遗传与 IPNHLSS / FAB-LMB 分层原话照录 */
CREATE TABLE IF NOT EXISTS pedbcell_pathology (
  id                        INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key               TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date             TEXT,            -- 活检病理/FISH 检测报告日期
  primary_site              TEXT NOT NULL,   -- 如 回盲部及肠系膜巨块 / 前上纵隔巨块
  histology_text            TEXT NOT NULL,   -- 病理组织学与免疫组化原话（CD20/CD10/BCL6/BCL2/Ki-67/CD30/CD23）
  who_subtype_text          TEXT,            -- WHO 5th 淋巴造血分类病历原话（工作台绝不推算）
  fish_genetics_text        TEXT,            -- FISH 与 NGS 原话（如 t(8;14) IGH::MYC / 9p24.1 扩增 / 11q / ID3 / SOCS1）
  ipnhlss_stage_text        TEXT,            -- St. Jude / IPNHLSS 分期病历原话（Stage I-IV）
  fab_lmb_group_text        TEXT,            -- FAB/LMB 危险度分组病历原话（Group A / B / C 及 LDH/COP d7 备注）
  cns_bm_baseline_text      TEXT,            -- 首诊腰穿 CNS 状态与双侧骨髓穿刺原话（CNS1-3 / BM %）
  pathology_org             TEXT,
  report_ref                TEXT,
  is_private                INTEGER NOT NULL DEFAULT 0,
  ver                       INTEGER NOT NULL DEFAULT 1,
  superseded_by             INTEGER,
  created_on                TEXT
);

/* 2. PET-CT（Deauville 五分法）与 CT/MRI 靶病灶 SPD 影像评估记录 */
CREATE TABLE IF NOT EXISTS pet_imaging_assessments (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on           TEXT NOT NULL,
  timepoint_label       TEXT NOT NULL,   -- baseline / cop_d7 / mid_pet / eot_pet / fu_3m
  tumor_spd_cm2         REAL,            -- 靶病灶最大垂直双径乘积之和（cm²）
  deauville_score       INTEGER,         -- PET-CT Deauville 五分法评分（1–5 离散节点）
  pet_suvmax            REAL,            -- 靶病灶最大标准摄取值 SUVmax
  cop_d7_shrink_pct     REAL,            -- COP 第 7 天靶病灶缩小百分比（仅记录报告原话数值，无则 NULL）
  imaging_note_verbatim TEXT,            -- 核医学科/儿童血液肿瘤科影像原话照录
  scan_org              TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER,
  created_on            TEXT
);

/* 3. COP 预减瘤、R-COPADM、R-CYM/R-CYVE、DA-EPOCH-R、鞘注与挽救免疫治疗历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- cop_cytoreduction_tls / r_copadm_induction / r_cym_r_cyve_consolidation / da_epoch_r_pmbcl / salvage_cart_bispecific / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道）
  regimen_text     TEXT,              -- 完整方案原话
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  it_injection_cnt INTEGER,           -- 鞘内注射次数（双联/三联）
  cycle_count      INTEGER,           -- 周期数
  cumulative_note  TEXT,              -- 累积剂量与关键防护备注（如 利妥昔单抗 6 剂、多柔比星 120 mg/m²、免纵隔放疗）
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中 / 结疗随访中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 肿瘤溶解综合征（TLS）防线与 HD-MTX 药代解救日志 */
CREATE TABLE IF NOT EXISTS tls_pk_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  uric_acid_umol        REAL,            -- 血尿酸（μmol/L，拉布立酶后需冰浴送检）
  ldh_val               REAL,            -- 血清 LDH（U/L）
  phosphorus_mmol       REAL,            -- 血磷（mmol/L）
  potassium_mmol        REAL,            -- 血钾（mmol/L）
  calcium_mmol          REAL,            -- 血钙（mmol/L）
  mtx_48h_umol          REAL,            -- HD-MTX 48h 血药浓度（μmol/L）
  creatinine_umol       REAL,            -- 血清肌酐（μmol/L）
  urine_ph_text         TEXT,            -- 尿 pH 与水化碱化记录（如 尿pH 7.5-8.0）
  rescue_note           TEXT,            -- 拉布立酶/亚叶酸钙解救与停 PPI/NSAIDs 原话
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 5. 中枢神经系统（CSF/鞘注）、骨髓受累与分子 MRD 随访日志 */
CREATE TABLE IF NOT EXISTS cns_bm_mrd_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  csf_cns_grade         INTEGER,         -- 中枢受累分级（1=CNS1, 2=CNS2, 3=CNS3 离散节点）
  bm_lymphoma_pct       REAL,            -- 骨髓涂片淋巴瘤细胞比例（%）
  ctdna_vaf_pct         REAL,            -- 血浆/CSF MYC::IGH 或克隆 ctDNA VAF（%）
  flow_mrd_pct          REAL,            -- 骨髓多参数流式 MRD（%）
  it_drugs_note         TEXT,            -- 同期鞘注药物记录（如 MTX 12mg + 氢化可的松 15mg + Ara-C 30mg）
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 6. 利妥昔单抗后免疫重建、口腔黏膜炎与骨髓低谷安全日志 */
CREATE TABLE IF NOT EXISTS immune_mucositis_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on          TEXT NOT NULL,
  regimen_cycle_text   TEXT,            -- 当前周期（如 R-COPADM1 / DA-EPOCH-R C4 / 结疗后 3 月）
  anc_val              REAL,            -- 中性粒细胞 ANC（×10⁹/L）
  plt_val              REAL,            -- 血小板 PLT（×10⁹/L）
  hb_val               REAL,            -- 血红蛋白 Hb（g/L）
  serum_igg_gl         REAL,            -- 血清 IgG（g/L）
  cd19_b_cell_ul       REAL,            -- 外周血 CD19+ B 细胞计数（cells/μL）
  mucositis_grade      INTEGER,         -- CTCAE v5.0 口腔黏膜炎分级（0–4 离散节点）
  pjp_vaccine_note     TEXT,            -- SMZ-TMP 防 PJP、IVIG 替代与禁打减毒活疫苗原话
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 7. 蒽环类心脏远期随访、生长发育与返校体能康复日志 */
CREATE TABLE IF NOT EXISTS cardiac_growth_rehab_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on            TEXT NOT NULL,
  echo_lvef_pct        REAL,            -- 超声心动图 LVEF（%）
  anthracycline_mgm2   REAL,            -- 多柔比星累计剂量（mg/m²）
  height_cm            REAL,            -- 实测身高（cm）
  height_sds           REAL,            -- 身高标准差积分（SD）
  lansky_kps_val       INTEGER,         -- Lansky (<16岁) / KPS 评分（0–100）
  school_rehab_note    TEXT,            -- 返校上课、体育活动与防感染照护要点
  caregiver_note       TEXT,            -- 家长居家护理与营养要点
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / scan_anxiety / school_stress / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 复查 PET-CT 前焦虑 / 口腔溃疡期心疼与照护 / 免疫恢复与返校沟通 / 家长照护压力
  body          TEXT NOT NULL,
  author        TEXT,            -- 家长 / 患儿自述
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 HD-MTX 48h 浓度 / 血清 IgG 与 CD19+ 重建 / PET Deauville 评估）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（9） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 病理与FISH分子分型 / PET-CT与Deauville / TLS与HD-MTX药代 / 免疫重建与心脏超声
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0,
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_pedbcell_pathology_profile ON pedbcell_pathology(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_pet_imaging_profile ON pet_imaging_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_tls_pk_profile ON tls_pk_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_cns_bm_mrd_profile ON cns_bm_mrd_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_immune_mucositis_profile ON immune_mucositis_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_cardiac_growth_rehab_profile ON cardiac_growth_rehab_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
