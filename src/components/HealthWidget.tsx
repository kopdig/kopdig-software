import { useHealthStatus } from '../hooks/useHealthStatus'

export function HealthWidget() {
  const { status, lastChecked } = useHealthStatus()

  const label =
    status === 'ok' ? 'Backend terhubung'
    : status === 'error' ? 'Backend error'
    : 'Backend belum terhubung'

  return (
    <div className="mt-8 flex items-center justify-center">
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium ${
          status === 'ok'
            ? 'border-accent/30 bg-accent-surface text-accent-strong'
            : status === 'error'
              ? 'border-error-border bg-error-bg text-error'
              : 'border-border bg-card-bg text-secondary'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            status === 'ok'
              ? 'bg-accent'
              : status === 'error'
                ? 'bg-error-dot'
                : 'bg-muted'
          }`}
          aria-hidden="true"
        />
        <span>{label}</span>
        {lastChecked && (
          <time
            className="font-mono text-[11px]"
            dateTime={lastChecked}
          >
            ({new Date(lastChecked).toLocaleTimeString('id-ID')})
          </time>
        )}
      </span>
    </div>
  )
}
