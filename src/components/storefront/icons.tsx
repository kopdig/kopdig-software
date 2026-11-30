import type { ReactNode } from 'react'
import type { StateIcon } from '../../lib/health-view'

export type IconName = StateIcon | 'wi' | 'wo' | 'up' | 'dl' | 'ph'

// One stroke family: 24-unit grid, round caps and joins.
const PATHS: Record<IconName, ReactNode> = {
  ok: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  re: <path d="M20 11a8 8 0 0 0-14.5-3.5M4 4v4h4M4 13a8 8 0 0 0 14.5 3.5M20 20v-4h-4" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  q: <path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 18h.01" />,
  cl: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  ci: <circle cx="12" cy="12" r="8" strokeDasharray="3.2 3.2" />,
  wi: <path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01" />,
  wo: (
    <>
      <path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01" />
      <path d="M3 3l18 18" />
    </>
  ),
  up: <path d="M7 17 17 7M8 7h9v9" />,
  dl: <path d="M12 4v11m-5-4 5 5 5-5M5 20h14" />,
  ph: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2" />
      <path d="M12 7v7m-3-3 3 3 3-3" />
    </>
  ),
}

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  )
}
