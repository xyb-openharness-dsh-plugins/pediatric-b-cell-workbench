import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, deleteSubject, addRecord, saveHospital } from '../lib/db.mjs'

test('SQLite 演示播种、建档、新增儿童成熟 B-NHL 记录与删档闭环', () => {
  const db = openStore(':memory:')
  try {
    const seeded = seedDemoData(db)
    assert.equal(seeded.skipped, false)
    assert.equal(seeded.profiles, 2)

    const boot = readBootstrap(db)
    assert.equal(boot.METRIC_GROUPS.length, 9)
    assert.ok(boot.METRIC_DEFS.length >= 21)
    assert.equal(boot.profiles[0].id, 'profile-a')
    assert.ok(boot.profiles[0].pathology.whoSubtypeText.includes('伯基特'))

    const created = createSubject(db, { name: '小航', ageYears: 9, tag: 'pDLBCL Group B', primarySite: '颈部淋巴结', histologyText: 'CD20+ 弥漫大 B 细胞淋巴瘤' })
    assert.equal(created.ok, true)

    const r1 = addRecord(db, { kind: 'lab', profileKey: created.profileKey, payload: { metricKey: 'TUMOR_SPD', value: 12.5, unit: 'cm²' } })
    assert.equal(r1.ok, true)
    const r2 = addRecord(db, { kind: 'treatment', profileKey: created.profileKey, payload: { courseKind: 'r_copadm_induction', title: 'R-COPADM1', startDate: '2026-11-20' } })
    assert.equal(r2.ok, true)
    const r3 = addRecord(db, { kind: 'tls_pk', profileKey: created.profileKey, payload: { uricAcidUmol: 220, mtx48hUmol: 0.21 } })
    assert.equal(r3.ok, true)
    const r4 = saveHospital(db, { profileKey: created.profileKey, name: '儿童医院', dept: '血液肿瘤科' })
    assert.equal(r4.ok, true)

    const del = deleteSubject(db, created.profileKey)
    assert.equal(del.ok, true)
  } finally {
    closeStore(db)
  }
})
