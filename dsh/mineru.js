/**
 * MinerU 六部件（儿童侵袭性成熟 B 细胞淋巴瘤 · 小童淋宝 PedBcellPal 版）：
 * 导入 → 队列 → 解析 → 候选（in_use=0）→ 人工核对入库 → 重复冲突分流。
 * Token 解析严格遵守「密钥文件先于环境变量」优先级；不落数据库、不进日志。
 */
import { readFileSync as readFileSyncFn, writeFileSync as writeFileSyncFn, mkdirSync, chmodSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { readZip } from '../lib/zip.js'

export const MINERU_TOKEN_URL = 'https://mineru.net/apiManage/token'
export const SECRETS_FILE = '.secrets/mineru-token'

export function defaultTokenFile() {
  return join(homedir(), '.pediatric-b-cell-workbench', 'mineru-token')
}

export function resolveToken({ readFileFn, env, tokenFile } = {}) {
  return resolveMineruToken({ readFileFn, env, tokenFile })
}

export function resolveMineruToken({ readFileFn, env, tokenFile } = {}) {
  const read = readFileFn || ((p) => { try { return readFileSyncFn(p, 'utf8') } catch { return null } })
  const secretFile = tokenFile || defaultTokenFile()
  const fromFile = read(secretFile)
  if (fromFile && typeof fromFile === 'string' && fromFile.trim()) return { source: 'file', token: fromFile.trim() }
  const fromEnv = env?.MINERU_TOKEN ?? process.env.MINERU_TOKEN
  if (fromEnv && String(fromEnv).trim()) return { source: 'env', token: String(fromEnv).trim() }
  return null
}

export function saveMineruToken(token, { writeFileFn, tokenFile } = {}) {
  const t = String(token || '').trim()
  if (!t) return { saved: false, reason: 'empty-token' }
  if (t.length > 4096) return { saved: false, reason: 'token-too-long' }
  const file = tokenFile || defaultTokenFile()
  const write = writeFileFn || ((p, s) => {
    mkdirSync(join(file, '..'), { recursive: true })
    writeFileSyncFn(p, s, 'utf8')
    try { chmodSync(p, 0o600) } catch { /* 权限收紧失败不阻塞 */ }
    return true
  })
  write(file, t)
  return { saved: true, path: file }
}

export function importFiles(files, { maxBytes = 50 * 1024 * 1024 } = {}) {
  const supported = ['.txt', '.md', '.csv', '.pdf', '.png', '.jpg', '.jpeg', '.webp', '.docx', '.xlsx']
  const accepted = []
  const rejected = []
  for (const f of files || []) {
    const name = String(f?.name || '')
    const ext = name.slice(name.lastIndexOf('.')).toLowerCase()
    if (!supported.includes(ext)) rejected.push({ name, reason: 'unsupported-type' })
    else if ((f?.size ?? 0) > maxBytes) rejected.push({ name, reason: 'too-large' })
    else accepted.push({ name, ext, size: f?.size ?? null, localOnly: ['.txt', '.md', '.csv'].includes(ext) })
  }
  return { batchId: 'batch-' + Date.now().toString(36), accepted, rejected }
}

export function enqueue(batch) {
  const jobs = (batch?.accepted || []).map((f, i) => ({
    jobId: `${batch.batchId}-${i}`,
    file: f.name,
    channel: f.localOnly ? 'local' : 'mineru-cloud',
    status: f.localOnly ? 'ready' : 'queued',
  }))
  return { batchId: batch?.batchId ?? null, jobs }
}

export function parseJob(job, { token } = {}) {
  if (job.channel === 'mineru-cloud' && !token) {
    return { ...job, status: 'needsSetup', reason: 'MINERU_TOKEN 未配置（设置页填 Token 后启用云解析）', tokenUrl: MINERU_TOKEN_URL }
  }
  return { ...job, status: job.status === 'ready' || token ? 'parsing' : job.status }
}

const NUM = /^[<>≥≤+-]?\s*\d+(?:\.\d+)?$/

export const METRIC_DICT = [
  { code: 'TUMOR_SPD', names: ['靶病灶SPD', '病灶双径乘积之和', 'SPD', 'TUMOR_SPD'] },
  { code: 'DEAUVILLE_SCORE', names: ['Deauville评分', 'Deauville五分法', 'PET-CT评分', 'DEAUVILLE_SCORE'] },
  { code: 'PET_SUVMAX', names: ['SUVmax', '最大标准摄取值', 'PET_SUVMAX'] },
  { code: 'SERUM_URIC_ACID', names: ['血尿酸', '血清尿酸', '尿酸', 'UA', 'SERUM_URIC_ACID'] },
  { code: 'LDH_LEVEL', names: ['乳酸脱氢酶', '血清LDH', 'LDH', 'LDH_LEVEL'] },
  { code: 'SERUM_PHOSPHORUS', names: ['血磷', '血清无机磷', 'SERUM_PHOSPHORUS'] },
  { code: 'SERUM_POTASSIUM', names: ['血钾', '血清钾', 'SERUM_POTASSIUM'] },
  { code: 'SERUM_CALCIUM', names: ['血钙', '血清钙', 'SERUM_CALCIUM'] },
  { code: 'CSF_CNS_GRADE', names: ['中枢受累分级', 'CNS分级', '脑脊液分级', 'CSF_CNS_GRADE'] },
  { code: 'BM_LYMPHOMA_PCT', names: ['骨髓淋巴瘤细胞比例', '骨髓L3细胞比例', 'BM_LYMPHOMA_PCT'] },
  { code: 'MYC_IGH_CTDNA_VAF', names: ['MYC ctDNA', 'ctDNA VAF', 'MYC::IGH ctDNA', 'MYC_IGH_CTDNA_VAF'] },
  { code: 'FLOW_MRD_PCT', names: ['流式MRD', '骨髓流式MRD', 'FLOW_MRD_PCT'] },
  { code: 'ANC', names: ['中性粒细胞绝对值', '中性粒细胞计数', 'ANC'] },
  { code: 'PLT', names: ['血小板计数', '血小板', 'PLT'] },
  { code: 'HB', names: ['血红蛋白浓度', '血红蛋白', 'Hb', 'HB'] },
  { code: 'MTX_48H_CONC', names: ['48h MTX浓度', '48小时甲氨蝶呤浓度', 'MTX 48h', 'MTX_48H_CONC'] },
  { code: 'SERUM_CREATININE', names: ['血肌酐', '血清肌酐', 'SCr', 'SERUM_CREATININE'] },
  { code: 'SERUM_IGG', names: ['血清IgG', '免疫球蛋白G', 'IgG', 'SERUM_IGG'] },
  { code: 'CD19_B_CELL_COUNT', names: ['CD19+ B细胞', 'CD19 B细胞计数', 'CD19_B_CELL_COUNT'] },
  { code: 'MUCOSITIS_GRADE', names: ['口腔黏膜炎分级', '黏膜炎分级', 'MUCOSITIS_GRADE'] },
  { code: 'ECHO_LVEF', names: ['左室射血分数', 'LVEF', '心功能LVEF', 'ECHO_LVEF'] },
  { code: 'HEIGHT_SDS', names: ['身高SDS', '身高标准差积分', 'HEIGHT_SDS'] },
  { code: 'LANSKY_KPS_SCORE', names: ['Lansky评分', 'Lansky/KPS评分', 'LANSKY_KPS_SCORE'] },
]

export function parseLocalText(text, { dateHint } = {}) {
  const out = []
  let currentDate = dateHint ?? null
  const lines = String(text || '').split(/\r?\n/)
  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue
    const dm = line.match(/(\d{4}[-/年]\d{1,2}[-/月]\d{1,2})/)
    if (dm) {
      const parts = dm[1].replace(/年|月|\//g, '-').replace(/日/g, '').split('-')
      currentDate = `${parts[0]}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`
    }
    for (const entry of METRIC_DICT) {
      let matchedLine = false
      for (const name of entry.names) {
        const re = new RegExp('(?:^|\\s|｜|\\|)' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*[:：\\s]\\s*([<>≥≤+-]?\\s*\\d+(?:\\.\\d+)?)\\s*([a-zA-Z/\\u4e00-\\u9fa5%·°⁹²μ]+)?', 'i')
        const m = line.match(re)
        if (m && NUM.test(m[1])) {
          out.push({
            code: entry.code,
            matchedName: name,
            date: currentDate,
            valueText: m[1].trim(),
            unit: (m[2] || '').trim() || null,
            kind: 'metric',
          })
          matchedLine = true
          break
        }
      }
      if (matchedLine) break
    }
  }
  return out
}

export function extractObservationCandidates(text, dateHint = null) {
  return parseLocalText(text, { dateHint }).map((c) => {
    const num = Number(c.valueText.replace(/[<>≥≤\s]/g, ''))
    return {
      sourceLocator: `line:${c.matchedName}`,
      confidence: 0.9,
      payload: {
        metricCode: c.code,
        valueNum: num,
        valueRaw: c.valueText,
        comparator: /[<>≥≤]/.test(c.valueText) ? (c.valueText.includes('<') ? '<' : '>') : '=',
        unitRaw: c.unit,
        occurredAt: c.date ?? dateHint ?? null,
        sourceText: `${c.matchedName} ${c.valueText}${c.unit ? ' ' + c.unit : ''}`,
      },
    }
  }).filter((c) => Number.isFinite(c.payload.valueNum))
}

export function toCandidates(parsed) {
  return (parsed || []).map((c) => ({ ...c, inUse: 0 }))
}

export function describeMineruFailure(error) {
  const status = error?.status ?? error?.httpStatus ?? null
  if (status === 401 || status === 403) return { kind: 'AUTH', message: `Token 无效或已过期，请前往 ${MINERU_TOKEN_URL} 重新获取` }
  if (status === 429) return { kind: 'QUOTA', message: 'MinerU 配额受限，请稍后重试或更换 Token' }
  return { kind: 'NETWORK', message: String(error?.message || error || '云解析失败') }
}

export async function extractWithMineru(bytes, ext, { token, fetchImpl = globalThis.fetch } = {}) {
  if (!token) {
    const err = new Error(`缺少 MinerU Token，请先前往 ${MINERU_TOKEN_URL} 申请并在设置页保存`)
    err.kind = 'NO_TOKEN'
    throw err
  }
  if (typeof fetchImpl !== 'function') throw new Error('当前运行时缺少 fetch 实现')
  if (ext === '.zip') {
    const zip = readZip(bytes)
    const mdName = zip.names.find((n) => n.endsWith('.md'))
    if (mdName) return { markdown: zip.text(mdName) }
  }
  const err = new Error('当前为离线/本机环境，未发起外部云上传；请确认网络与 Token 后在客户端触发解析')
  err.kind = 'OFFLINE'
  throw err
}
