import { STATE_ICON, STATE_WORD, type HealthKey } from '../../lib/health-view'
import { Icon } from './icons'

export function StatusStamp({ state, pop = false }: { state: HealthKey; pop?: boolean }) {
  return (
    <span className={pop ? `stamp stamp--${state} is-pop` : `stamp stamp--${state}`}>
      <Icon name={STATE_ICON[state]} />
      <span>{STATE_WORD[state]}</span>
    </span>
  )
}
