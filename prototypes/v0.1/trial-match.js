/* 35 号 · 儿童侵袭性成熟 B 细胞淋巴瘤临床试验粗筛纯函数（小童淋宝 PedBcellPal · 仅展示层计算）
 * 红线约束：
 *   1. 判据只来自快照真实字段（title/conditions/studyType/overallStatus/hasChinaSite/healthyVolunteers）；未结构化项标 '?' 不进已对照分母；
 *   2. 可对照项不足 2 条不出百分数（pct = null，归入「需补充信息」）；
 *   3. 待确认（'?'）按 0 符合计，不进已对照分母；
 *   4. 受试人群红线：健康人群 / 预防性疫苗试验一律判「硬性条件不满足」（pct: 0）；
 *   5. 符合度 pct 只在展示层计算，不写判读列、不称"入选资格"或"疗效预测"；
 *   6. 登记状态一律标注「未核实，以官方登记页与主诊医生为准 · 快照 2026-11-26」。
 */
;(function (global) {
  'use strict'

  var RELEVANT = /burkitt|b[-\s]?cell\s+(?:lymphoma|nhl|non[-\s]?hodgkin|leukemia|leukaemia)|b[-\s]?nhl|b[-\s]?al\b|dlbcl|diffuse\s+large\s+b[-\s]?cell|pmbcl|primary\s+mediastinal|mature\s+b[-\s]?cell|non[-\s]?hodgkin|r[-\s]?copadm|r[-\s]?cym|r[-\s]?cyve|fab\s*\/?\s*lmb|da[-\s]?epoch[-\s]?r|myc\s+rearrang|t\(8;14\)|cd19|cd20|rituximab|伯基特|弥漫大\s*b|原发纵隔|成熟\s*b\s*细胞|非霍奇金淋巴瘤|儿童淋巴瘤|b\s*细胞淋巴瘤/i

  function items(facts, prefs) {
    var out = []
    var title = String((facts && (facts.fullTitle || facts.title)) || '')
    var conds = Array.isArray(facts && facts.conditions) ? facts.conditions.join(' / ') : String((facts && facts.conditions) || '')
    var haystack = title + ' ' + conds
    var rawType = String((facts && (facts.rawStudyType || facts.studyType)) || '')
    var status = String((facts && (facts.overallStatus || facts.status)) || '')
    var hasChina = Boolean(facts && facts.hasChinaSite)
    var prefType = prefs && prefs.type ? String(prefs.type) : 'all'
    var prefRegion = prefs && prefs.region ? String(prefs.region) : 'all'
    var prefSubtype = prefs && prefs.subtype ? String(prefs.subtype) : 'all'

    /* ① 疾病相关性（硬性条件） */
    var relOk = Boolean(facts && (facts.isPedBcellSpecific || facts.isBcellSpecific)) || RELEVANT.test(haystack)
    out.push({
      state: relOk ? '✓' : '✕',
      label: '与本台疾病相关（儿童侵袭性成熟 B 细胞淋巴瘤 / 伯基特 / pDLBCL / PMBCL）',
      hard: true,
      got: '题目「' + (title.length > 48 ? title.slice(0, 48) + '…' : title) + '」',
      req: '登记题目或适应症字段包含 Burkitt / Mature B-Cell NHL / Pediatric DLBCL / PMBCL / R-COPADM / DA-EPOCH-R 相关词条'
    })

    /* ①b 受试人群红线：健康人群 / 预防性疫苗试验不是儿童成熟 B 细胞淋巴瘤患者治疗试验 */
    var healthyPop = Boolean(facts && facts.healthyVolunteers) ||
      /healthy\s+(volunteer|participant|female|male|adult|child|subject|women|men)s?|健康(人群|志愿者|受试者|儿童)/i.test(haystack + ' ' + title)
    var prophVaccine = /vaccin|疫苗/i.test(haystack + ' ' + title) &&
      /immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|免疫原性|预防性/i.test(haystack + ' ' + title) &&
      !/therapeutic|treatment of|lymphoma|burkitt|dlbcl|leukemia|治疗性/i.test(title)
    if (healthyPop || prophVaccine) {
      out.push({
        state: '✕',
        label: '受试人群为儿童侵袭性成熟 B 细胞淋巴瘤患者（非健康人群 / 预防性疫苗试验）',
        hard: true,
        got: '题目/入排字段提示：接受健康志愿者或属于预防性疫苗研究',
        req: '本台只对照儿童侵袭性成熟 B 细胞淋巴瘤患者治疗/随访类研究；健康人群或预防性疫苗试验不适用已确诊患儿'
      })
    }

    /* ② 研究类型偏好 */
    if (prefType !== 'all') {
      var wantInterv = prefType === 'interventional'
      var isInterv = /INTERVENTIONAL|干预|介入/i.test(rawType)
      var isObs = /OBSERVATIONAL|观察/i.test(rawType)
      var typeKnown = isInterv || isObs
      out.push({
        state: !typeKnown ? '?' : ((wantInterv && isInterv) || (!wantInterv && isObs) ? '✓' : '✕'),
        label: '研究类型与偏好一致',
        hard: false,
        got: rawType ? '快照字段 studyType：「' + rawType + '」' : '快照未填 studyType（待核原登记页）',
        req: '建档偏好：' + (wantInterv ? '干预性研究（INTERVENTIONAL）' : '观察性研究（OBSERVATIONAL）')
      })
    } else if (rawType) {
      out.push({
        state: /INTERVENTIONAL|OBSERVATIONAL|干预|观察/i.test(rawType) ? '✓' : '?',
        label: '已登记明确研究类型',
        hard: false,
        got: '快照字段 studyType：「' + rawType + '」',
        req: '登记库具备明确研究类型字段'
      })
    }

    /* ③ 地区/中国中心偏好 */
    if (prefRegion === 'china') {
      out.push({
        state: hasChina ? '✓' : '✕',
        label: '登记信息含中国/港澳台研究中心',
        hard: false,
        got: hasChina ? '快照地区字段含中国/港澳台中心（待核实地开组状态）' : '快照地区字段未见中国中心',
        req: '建档偏好：优先查看含中国/港澳台中心的登记研究'
      })
    }

    /* ④ 儿童成熟 B 细胞淋巴瘤亚型与危险度精准偏好 */
    if (prefSubtype === 'pedbcell_burkitt_lmb') {
      var mBl = /burkitt|b[-\s]?al\b|myc|t\(8;14\)|copadm|cym|cyve|fab\s*\/?\s*lmb|inter[-\s]?b[-\s]?nhl|伯基特/i.test(haystack)
      out.push({
        state: mBl ? '✓' : '?',
        label: '登记词条涉及伯基特淋巴瘤/白血病（BL/B-AL）或 FAB/LMB R-COPADM 方案',
        hard: false,
        got: mBl ? '标题/适应症含伯基特淋巴瘤、MYC 重排或 FAB/LMB R-COPADM 相关词条' : '快照摘要未结构化标注伯基特/FAB-LMB 要求，标为待确认',
        req: '档案关注伯基特淋巴瘤分层免疫化疗与 ctDNA MRD，以研究方案原文为准'
      })
    } else if (prefSubtype === 'pedbcell_pdlbcl') {
      var mDlbcl = /dlbcl|diffuse\s+large\s+b|gcb|irf4|11q|弥漫大\s*b/i.test(haystack)
      out.push({
        state: mDlbcl ? '✓' : '?',
        label: '登记词条涉及儿童弥漫大 B 细胞淋巴瘤（pDLBCL / GCB / IRF4 / 11q）',
        hard: false,
        got: mDlbcl ? '标题/适应症含儿童弥漫大 B 细胞淋巴瘤相关词条' : '快照摘要未结构化标注 pDLBCL 状态，标为待确认',
        req: '档案关注儿童弥漫大 B 细胞淋巴瘤方案，以方案原文为准'
      })
    } else if (prefSubtype === 'pedbcell_pmbcl') {
      var mPmbcl = /pmbcl|primary\s+mediastinal|da[-\s]?epoch|9p24|nivolumab|pembrolizumab|brentuximab|原发纵隔/i.test(haystack)
      out.push({
        state: mPmbcl ? '✓' : '?',
        label: '登记词条涉及原发纵隔大 B 细胞淋巴瘤（PMBCL）或 DA-EPOCH-R / PD-1 方案',
        hard: false,
        got: mPmbcl ? '标题/适应症含 PMBCL、DA-EPOCH-R、9p24.1 或 PD-1 免疫联合相关词条' : '快照摘要未结构化标注 PMBCL 要求，标为待确认',
        req: '档案关注 PMBCL 免放疗方案与免疫联合研究，以方案原文为准'
      })
    } else if (prefSubtype === 'pedbcell_relapsed_cart') {
      var mCart = /relapsed|refractory|car[-\s]?t|cd19|cd22|blinatumomab|polatuzumab|r[-\s]?ice|glo[-\s]?bnhl|复发|难治/i.test(haystack)
      out.push({
        state: mCart ? '✓' : '?',
        label: '登记词条涉及复发/难治挽救、CD19/CD22 CAR-T、双抗或 ADC 平台',
        hard: false,
        got: mCart ? '标题/适应症含复发难治、CD19/CD22 CAR-T、贝林妥欧单抗或维泊妥珠单抗词条' : '快照摘要未结构化标注复发难治挽救要求，标为待确认',
        req: '档案关注复发难治儿童成熟 B-NHL 细胞免疫与靶向桥接研究，以方案原文为准'
      })
    }

    /* ⑤ 招募状态（硬口径：登记状态未核实，始终标待确认 '?' 不进分母） */
    out.push({
      state: '?',
      label: '当前招募与入排资格（待核官方登记页）',
      hard: false,
      got: '快照登记状态：' + (status || '未知') + '（登记状态一律未核实，条目无法结构化替代入排审核，标为待确认，需核方案原文 · 快照 2026-11-26）',
      req: '实时在招且符合全部年龄/病理/器官功能入排标准——以 ClinicalTrials.gov 官方登记页与儿童血液肿瘤中心核实为准'
    })

    return out
  }

  function score(itemListOrFacts, prefs) {
    var list = Array.isArray(itemListOrFacts) ? itemListOrFacts : items(itemListOrFacts || {}, prefs || {})
    var hardFail = list.some(function (i) { return i.hard && i.state === '✕' })
    var comparable = list.filter(function (i) { return i.state !== '?' })
    var unknown = list.filter(function (i) { return i.state === '?' }).length
    if (hardFail) {
      var failReason = '未满足硬性条件（疾病相关性或受试人群为儿童侵袭性成熟 B 细胞淋巴瘤患者）；仅作粗筛参考，登记状态未核实 · 快照 2026-11-26'
      return {
        items: list,
        pct: 0,
        ok: 0,
        matched: 0,
        m: comparable.length,
        checked: comparable.length,
        unknown: unknown,
        tier: '硬性条件不满足',
        reason: failReason,
        note: failReason
      }
    }
    if (comparable.length < 2) {
      var okLow = comparable.filter(function (i) { return i.state === '✓' }).length
      var lowReason = '可对照项不足 2 条，暂不出粗筛百分数；待确认项按 0 符合计，需核方案原文 · 快照 2026-11-26'
      return {
        items: list,
        pct: null,
        ok: okLow,
        matched: okLow,
        m: comparable.length,
        checked: comparable.length,
        unknown: unknown,
        tier: '需补充信息',
        reason: lowReason,
        note: lowReason
      }
    }
    var ok = comparable.filter(function (i) { return i.state === '✓' }).length
    var pct = Math.round((ok / comparable.length) * 100)
    var okReason = '粗筛符合度仅反映已对照字段命中比例，不是入组资格，也不代表效果；登记状态未核实 · 快照 2026-11-26'
    return {
      items: list,
      pct: pct,
      ok: ok,
      matched: ok,
      m: comparable.length,
      checked: comparable.length,
      unknown: unknown,
      tier: tierOf(pct),
      reason: okReason,
      note: okReason
    }
  }

  function tierOf(pct) {
    if (pct == null) return '需补充信息'
    if (pct >= 75) return '字段都对得上'
    if (pct >= 40) return '部分对得上'
    if (pct >= 1) return '需补充信息'
    return '硬性条件不满足'
  }

  function tierLabel(pct) {
    if (pct == null) return '需补充信息（可对照不足 2 条）'
    if (pct >= 75) return '高 · 字段都对得上'
    if (pct >= 40) return '中 · 部分对得上'
    if (pct >= 1) return '低 · 少数对得上'
    return '硬性条件不满足'
  }

  var api = {
    items: items,
    score: score,
    tier: tierOf,
    tierLabel: tierLabel,
    RELEVANT: RELEVANT
  }

  global.TRIAL_MATCH = api
  global.PedBcellTrialMatch = api
})(typeof window !== 'undefined' ? window : globalThis)
