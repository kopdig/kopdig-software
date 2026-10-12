import type { ReactNode } from 'react'

interface Props {
  title: string
  description: string
  icon: ReactNode
  url?: string
  badge?: string
}

export function ClientCard({ title, description, icon, url, badge }: Props) {
  const hasUrl = Boolean(url && url.length > 0)
  const status = hasUrl ? 'Siap' : 'Segera Hadir'

  function handleActivate() {
    if (hasUrl) window.open(url!, '_blank', 'noopener')
  }

  return (
    <article
      className={`flex h-full w-full flex-col rounded-lg border bg-card-bg p-6 ${
        hasUrl
          ? 'cursor-pointer border-accent/20 hover:border-accent'
          : 'border-border opacity-60'
      }`}
      onClick={handleActivate}
      role={hasUrl ? 'link' : undefined}
      tabIndex={hasUrl ? 0 : -1}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleActivate()
        }
      }}
      aria-disabled={!hasUrl}
      aria-label={hasUrl ? `${title}: ${status}` : `${title}: ${status}, belum tersedia`}
    >
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-accent-surface text-accent">
          {icon}
        </div>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      </div>
      <p className="flex-1 text-sm leading-relaxed text-secondary">{description}</p>
      <div className="mt-4">
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
            hasUrl
              ? 'bg-accent-strong text-white'
              : 'border border-border text-secondary'
          }`}
        >
          {badge ?? status}
        </span>
      </div>
    </article>
  )
}
