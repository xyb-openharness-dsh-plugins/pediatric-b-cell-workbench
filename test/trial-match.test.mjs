import test from 'node:test'
import assert from 'node:assert/strict'
import '../public/trial-match.js'

const TM = globalThis.TRIAL_MATCH

test('临床试验粗筛纯函数（globalThis.TRIAL_MATCH）：儿童成熟 B 细胞淋巴瘤正常匹配 + 健康人群/预防性疫苗硬性排除（pct: 0）', () => {
  assert.ok(TM && typeof TM.score === 'function' && typeof TM.items === 'function')

  const pedBcellTrial = {
    title: 'Multicenter Study of Risk-Adapted Immunochemotherapy (R-COPADM/R-CYM) in Chinese Children With Burkitt Lymphoma',
    conditions: ['Pediatric Mature B-Cell Non-Hodgkin Lymphoma', 'Burkitt Lymphoma'],
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
    hasChinaSite: true,
    healthyVolunteers: false,
    isPedBcellSpecific: true,
  }
  const sc1 = TM.score(pedBcellTrial, { type: 'interventional', region: 'china', subtype: 'pedbcell_burkitt_lmb' })
  assert.ok(sc1.pct >= 75)
  assert.equal(sc1.tier, '字段都对得上')

  /* 兼容 score(items(facts, prefs)) 调用方式 */
  const sc1b = TM.score(TM.items(pedBcellTrial, { type: 'interventional', region: 'china', subtype: 'pedbcell_burkitt_lmb' }))
  assert.equal(sc1b.pct, sc1.pct)
  assert.equal(sc1b.tier, '字段都对得上')

  const healthyTrial = {
    title: 'Phase 1 Safety and Immunogenicity Study of Preventive Vaccine in Healthy Volunteers',
    conditions: ['Healthy Volunteers', 'Burkitt Lymphoma'],
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
    hasChinaSite: true,
    healthyVolunteers: true,
  }
  const sc2 = TM.score(healthyTrial, { type: 'interventional', region: 'china', subtype: 'all' })
  assert.equal(sc2.pct, 0)
  assert.equal(sc2.tier, '硬性条件不满足')

  const nonPedBcell = {
    title: 'Study of Drug X in Gastric Adenocarcinoma Patients',
    conditions: ['Gastric Cancer'],
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
  }
  const sc3 = TM.score(nonPedBcell, { type: 'all', region: 'all', subtype: 'all' })
  assert.equal(sc3.pct, 0)
  assert.equal(sc3.tier, '硬性条件不满足')
})
