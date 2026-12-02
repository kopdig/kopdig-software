import type { ClientSpec } from '../../lib/clients'
import { Icon } from './icons'

const NEED = {
  online: { icon: 'wi', label: 'Perlu internet' },
  offline: { icon: 'wo', label: 'Bekerja offline' },
} as const

interface NoticeProps {
  client: ClientSpec
  pressed: boolean
  shortcutsOn: boolean
  onActivate: (client: ClientSpec) => void
}

export function Notice({ client, pressed, shortcutsOn, onActivate }: NoticeProps) {
  const need = NEED[client.connectivity]
  const hasUrl = client.url.trim().length > 0
  return (
    <article className={`notice notice--${client.key}`}>
      <span className="notice__tape notice__tape--l" aria-hidden="true" />
      <span className="notice__tape notice__tape--r" aria-hidden="true" />
      <div className="notice__head">
        <span className="circ" aria-hidden="true">
          {client.key}
        </span>
        <span className="need">
          <Icon name={need.icon} />
          {need.label}
        </span>
      </div>
      <h2 className="notice__title"><span className="sr-only">Aplikasi </span>{client.title}</h2>
      <p className="notice__for">{client.forRole}</p>
      <ol className="notice__list" role="list">
        {client.bullets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
      {hasUrl ? (
        <a
          className={pressed ? 'tab is-pressed' : 'tab'}
          href={client.url}
          target="_blank"
          rel="noopener noreferrer"
          data-client={client.key}
          aria-keyshortcuts={shortcutsOn ? client.key : undefined}
          onClick={() => onActivate(client)}
        >
          <span className="tab__label">
            {client.action}
            <Icon name={client.actionIcon} />
            <span className="sr-only"> {client.title}, terbuka di tab baru</span>
          </span>
          <kbd className="tab__key" aria-hidden="true">
            {client.key}
          </kbd>
        </a>
      ) : (
        <p className={pressed ? 'tab tab--off is-pressed' : 'tab tab--off'}>
          <span>Belum tersedia.</span>
          <span>Hubungi admin cabang.</span>
        </p>
      )}
    </article>
  )
}
