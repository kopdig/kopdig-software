// Pure status model for the hub. No React and no fetching: the hook supplies the
// snapshot and the caller supplies the clock, so every state can be checked directly.

export type HealthStatus = 'unknown' | 'ok' | 'error'

export interface HealthSnapshot {
  status: HealthStatus
  lastChecked?: string
  loading?: boolean
}

/** chk = checking, off = never checked, old = stale, ok, bad = error, unk = inconclusive. */
export type HealthKey = 'chk' | 'off' | 'old' | 'ok' | 'bad' | 'unk'

export type StateIcon = 'ok' | 're' | 'x' | 'q' | 'cl' | 'ci'

export interface CheckedAt {
  iso: string
  clock: string
  ago: string
}

export interface HealthView {
  key: HealthKey
  checked: CheckedAt | null
  lead: string
  note: string
}

/** A result older than this no longer describes the backend, so the page says so. */
export const STALE_AFTER_MS = 5 * 60 * 1000

export const STATE_WORD: Record<HealthKey, string> = {
  chk: 'Memeriksa',
  off: 'Belum diperiksa',
  old: 'Sudah lama',
  ok: 'Merespons',
  bad: 'Tidak merespons',
  unk: 'Belum pasti',
}

export const STATE_ICON: Record<HealthKey, StateIcon> = {
  chk: 're',
  off: 'ci',
  old: 'cl',
  ok: 'ok',
  bad: 'x',
  unk: 'q',
}

export function formatClock(iso: string): string {
  return new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
}

export function formatAgo(iso: string, now: number): string {
  const minutes = Math.floor((now - Date.parse(iso)) / 60_000)
  if (minutes < 1) return 'baru saja'
  if (minutes < 60) return `${minutes} menit lalu`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} jam lalu`
  return `${Math.floor(hours / 24)} hari lalu`
}

export function deriveHealthView(snapshot: HealthSnapshot, autoFetch: boolean, now: number): HealthView {
  if (snapshot.loading) {
    return { key: 'chk', checked: null, lead: 'Menunggu jawaban backend.', note: 'Paling lama 5 detik.' }
  }
  if (!snapshot.lastChecked) {
    return {
      key: 'off',
      checked: null,
      lead: autoFetch ? 'Belum ada hasil.' : 'Pemeriksaan otomatis mati.',
      note: 'Tekan Periksa ulang.',
    }
  }
  const at = snapshot.lastChecked
  const checked: CheckedAt = { iso: at, clock: formatClock(at), ago: formatAgo(at, now) }
  if (now - Date.parse(at) > STALE_AFTER_MS) {
    return { key: 'old', checked, lead: '', note: 'Tekan Periksa ulang.' }
  }
  if (snapshot.status === 'ok') return { key: 'ok', checked, lead: '', note: 'Tidak diperbarui otomatis.' }
  if (snapshot.status === 'error') {
    return { key: 'bad', checked, lead: '', note: 'Periksa koneksi, lalu coba lagi.' }
  }
  return { key: 'unk', checked, lead: '', note: 'Hubungi admin cabang.' }
}
