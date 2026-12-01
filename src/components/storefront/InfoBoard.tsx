import type { HealthView } from '../../lib/health-view'
import { Icon } from './icons'
import { StatusStamp } from './Stamp'

interface InfoBoardProps {
  view: HealthView
  shortcutsOn: boolean
  onRetry: () => void
}

export function InfoBoard({ view, shortcutsOn, onRetry }: InfoBoardProps) {
  const busy = view.key === 'chk'
  return (
    <aside className="board" aria-labelledby="board-title">
      <h2 className="board__title" id="board-title">
        Informasi
      </h2>
      <section className="memo" aria-labelledby="memo-title">
        <i className="pin" aria-hidden="true" />
        <h3 className="memo__title" id="memo-title">
          Status backend
        </h3>
        {/* Only the state word is live: the minutes in the text would be announced every minute. */}
        <p className="memo__stamp">
          <span role="status" aria-live="polite">
            <StatusStamp key={view.key} state={view.key} pop />
          </span>
        </p>
        <p className="memo__text">
          {view.checked ? (
            <>
              Diperiksa <time dateTime={view.checked.iso}>{view.checked.clock}</time>, {view.checked.ago}.
            </>
          ) : (
            view.lead
          )}
        </p>
        <p className="memo__text">{view.note}</p>
        <button
          type="button"
          className="retry"
          onClick={busy ? undefined : onRetry}
          aria-disabled={busy}
          aria-label="Periksa ulang status backend"
          aria-keyshortcuts={shortcutsOn ? 'r' : undefined}
        >
          <Icon name="re" />
          Periksa ulang
          <kbd className="retry__key" aria-hidden="true">
            R
          </kbd>
        </button>
      </section>
    </aside>
  )
}
