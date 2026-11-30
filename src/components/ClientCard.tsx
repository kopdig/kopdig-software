import type { ReactNode } from 'react'

interface Props {
  title: string
  description: string
  icon: ReactNode
  url?: string
  /** Verb shown in the badge when the card is active (e.g. "Buka", "Unduh Penginstal"). */
  actionLabel?: string
  /** Physical keyboard accelerator for the hardware terminal (e.g. "1", "2", "3"). */
  shortcutKey?: string
  /** Transient flag raised when the card was triggered by keyboard accelerator. */
  pressed?: boolean
}

export function ClientCard({
  title,
  description,
  icon,
  url,
  actionLabel = 'Buka',
  shortcutKey,
  pressed = false,
}: Props) {
  const hasUrl = Boolean(url && url.length > 0)

  const shell =
    `client-card group flex h-full w-full flex-col rounded-[var(--radius-card)] border bg-card-bg p-6 text-left ${
      pressed ? 'pressed' : ''
    }`

  const body = (
    <>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-chip)] transition-colors duration-200 ${
              hasUrl ? 'bg-accent text-white group-hover:bg-accent-hover' : 'bg-accent-surface text-accent opacity-60'
            }`}
          >
            {icon}
          </div>
          <h2
            className={`text-2xl font-semibold tracking-tight ${
              hasUrl ? 'text-foreground' : 'text-secondary'
            }`}
          >
            {title}
          </h2>
        </div>

        {shortcutKey && (
          <kbd aria-hidden="true" className="keycap mt-0.5">
            {shortcutKey}
          </kbd>
        )}
      </div>

      <p className="flex-1 text-pretty text-sm leading-relaxed text-secondary">{description}</p>

      <div className="mt-5 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            hasUrl
              ? 'bg-accent-strong text-white group-hover:bg-accent'
              : 'border border-dashed border-border text-secondary'
          }`}
        >
          {hasUrl ? actionLabel : 'Belum Dikonfigurasi'}
          {hasUrl && (
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
            >
              →
            </span>
          )}
        </span>
        {hasUrl && <span className="sr-only"> (terbuka di tab baru)</span>}
      </div>
    </>
  )

  if (hasUrl) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        data-active="true"
        data-client={shortcutKey}
        aria-keyshortcuts={shortcutKey}
        className={`${shell} border-border hover:border-accent`}
      >
        {body}
      </a>
    )
  }

  return (
    <div data-active="false" data-client={shortcutKey} className={`${shell} border-border`}>
      {body}
    </div>
  )
}
