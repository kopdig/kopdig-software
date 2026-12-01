// Zero-dependency checks for the status model. Run: bun scripts/health-view.check.ts
import assert from 'node:assert/strict'
import { deriveHealthView, formatAgo, STALE_AFTER_MS } from '../src/lib/health-view'

const NOW = Date.parse('2026-11-30T07:32:00.000Z')
const minutesAgo = (minutes: number) => new Date(NOW - minutes * 60_000).toISOString()
let passed = 0

function check(name: string, run: () => void): void {
  run()
  passed += 1
  console.log(`ok ${passed} - ${name}`)
}

check('loading wins over a stored result', () => {
  const view = deriveHealthView({ status: 'ok', lastChecked: minutesAgo(1), loading: true }, false, NOW)
  assert.equal(view.key, 'chk')
  assert.equal(view.checked, null)
  assert.equal(view.note, 'Paling lama 5 detik.')
})

check('never checked with automatic fetch off', () => {
  const view = deriveHealthView({ status: 'unknown' }, false, NOW)
  assert.equal(view.key, 'off')
  assert.equal(view.lead, 'Pemeriksaan otomatis mati.')
})

check('ok two minutes ago shows the check time', () => {
  const view = deriveHealthView({ status: 'ok', lastChecked: minutesAgo(2) }, false, NOW)
  assert.equal(view.key, 'ok')
  assert.equal(view.checked?.ago, '2 menit lalu')
  assert.match(view.checked?.clock ?? '', /^\d{2}\.\d{2}$/)
})

check('error maps to bad', () => {
  assert.equal(deriveHealthView({ status: 'error', lastChecked: minutesAgo(2) }, false, NOW).key, 'bad')
})

check('inconclusive probe (404/401) maps to unk', () => {
  assert.equal(deriveHealthView({ status: 'unknown', lastChecked: minutesAgo(2) }, false, NOW).key, 'unk')
})

check('exactly five minutes is still fresh', () => {
  assert.equal(deriveHealthView({ status: 'ok', lastChecked: minutesAgo(5) }, false, NOW).key, 'ok')
})

check('just past five minutes is stale', () => {
  const lastChecked = new Date(NOW - STALE_AFTER_MS - 1).toISOString()
  assert.equal(deriveHealthView({ status: 'ok', lastChecked }, false, NOW).key, 'old')
})

check('stale hides a stored outcome and shows the age', () => {
  const view = deriveHealthView({ status: 'ok', lastChecked: minutesAgo(40) }, false, NOW)
  assert.equal(view.key, 'old')
  assert.equal(view.checked?.ago, '40 menit lalu')
  assert.equal(view.note, 'Tekan Periksa ulang.')
})

check('elapsed wording in Indonesian', () => {
  assert.equal(formatAgo(minutesAgo(0), NOW), 'baru saja')
  assert.equal(formatAgo(minutesAgo(75), NOW), '1 jam lalu')
  assert.equal(formatAgo(minutesAgo(60 * 24 * 3), NOW), '3 hari lalu')
})

check('clock skew never produces a negative age', () => {
  assert.equal(formatAgo(new Date(NOW + 60_000).toISOString(), NOW), 'baru saja')
})

console.log(`health-view: ${passed} checks passed`)
