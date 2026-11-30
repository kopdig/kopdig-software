import { CONFIG } from '../config'
import { useHealthStatus } from '../hooks/useHealthStatus'
import { RefreshIcon } from './icons'

export function HealthWidget() {
  const { status, lastChecked, loading, refetch } = useHealthStatus()

  // Auto-polling off means "not configured", not "backend down". We only say
  // that when no manual probe has produced a result yet.
  const notProbed = status === 'unknown' && !lastChecked
  const autoDisabled = !CONFIG.ENABLE_HEALTH_FETCH && notProbed

  const label =
    loading ? 'Memeriksa backend...'
    : autoDisabled ? 'Pemeriksaan backend nonaktif'
    : status === 'ok' ? 'Backend terhubung'
    : status === 'error' ? 'Backend tidak merespons'
    : 'Status backend belum diketahui'

  const tone =
    status === 'ok' ? 'border-accent/30 bg-accent-surface text-accent-strong'
    : status === 'error' ? 'border-error-border bg-error-bg text-error'
    : 'border-border bg-card-bg text-secondary'

  const dot =
    status === 'ok' ? 'bg-accent'
    : status === 'error' ? 'bg-error-dot'
    : 'bg-muted'

  // A probe that completed but returned an unexpected status (404/401) is
  // distinct from a plain network drop: surface the likely cause.
  const probeInconclusive = status === 'unknown' && Boolean(lastChecked)

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="relative flex items-center gap-2">
        {status === 'ok' && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-accent/15 blur-xl"
          />
        )}
        <span
          role="status"
          aria-live="polite"
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium ${tone}`}
        >
          <span
            className={`h-2 w-2 rounded-full ${dot} ${loading ? 'heartbeat' : ''} ${status === 'ok' ? 'beacon-settle' : ''}`}
            aria-hidden="true"
          />
          <span>{label}</span>
          {lastChecked && !loading && (
            <time className="font-mono text-xs font-normal tabular-nums" dateTime={lastChecked}>
              ({new Date(lastChecked).toLocaleTimeString('id-ID')})
            </time>
          )}
        </span>

        <button
          type="button"
          onClick={refetch}
          disabled={loading}
          aria-label="Periksa ulang status backend"
          aria-keyshortcuts="r"
          className="depth-hover inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card-bg text-secondary active:scale-95 disabled:opacity-60 disabled:active:scale-100 motion-reduce:active:scale-100"
        >
          <span className={loading ? 'animate-spin' : undefined} aria-hidden="true">
            <RefreshIcon />
          </span>
        </button>
      </div>

      {status === 'ok' && (
        <p className="text-center text-xs font-medium text-accent-strong">
          Sistem siap melayani transaksi.
        </p>
      )}

      {status === 'error' && (
        <p className="max-w-md text-center text-xs text-secondary">
          Tidak dapat menghubungi server koperasi. Periksa koneksi, lalu coba lagi. Bila
          berulang, hubungi admin cabang.
        </p>
      )}

      {probeInconclusive && (
        <p className="max-w-md text-center text-xs text-secondary">
          Endpoint kesehatan tidak ditemukan atau membutuhkan otorisasi. Periksa jalur
          dan kredensial backend, lalu hubungi admin cabang.
        </p>
      )}
    </div>
  )
}
