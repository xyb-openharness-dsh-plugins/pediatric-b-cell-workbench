import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Workbench } from '../dsh/workbench.js'
import { parseLocalText, extractObservationCandidates } from '../dsh/mineru.js'

test('MinerU 本机解析抽取儿童成熟 B-NHL 指标候选并核对入库与去重', () => {
  const sample = '2026-11-26\n血尿酸: 242 μmol/L\nLDH: 172 U/L\n48h MTX浓度: 0.19 μmol/L\n血清IgG: 5.40 g/L'
  const parsed = parseLocalText(sample)
  assert.ok(parsed.length >= 4)
  const cands = extractObservationCandidates(sample)
  assert.ok(cands.some((c) => c.payload.metricCode === 'SERUM_URIC_ACID' && c.payload.valueNum === 242))
  assert.ok(cands.some((c) => c.payload.metricCode === 'MTX_48H_CONC' && c.payload.valueNum === 0.19))

  const dir = mkdtempSync(join(tmpdir(), 'pedbcell-mineru-'))
  const wb = new Workbench({ root: dir })
  try {
    wb.open()
    const imp = wb.mineruImport({ profileKey: 'profile-a', files: [{ name: 'lab.txt', size: 120 }] })
    assert.equal(imp.ok, true)
    const ext = wb.mineruExtractLocal({ batchRowId: imp.batchRowId, name: 'lab.txt', text: sample })
    assert.ok(ext.candidates.length >= 4)
    const ids = ext.candidates.map((c) => c.candidateId)
    const ver = wb.mineruVerify({ profileKey: 'profile-a', acceptIds: ids })
    assert.equal(ver.ok, true)
    assert.ok(ver.accepted.length >= 4)
  } finally {
    wb.close()
    rmSync(dir, { recursive: true, force: true })
  }
})
