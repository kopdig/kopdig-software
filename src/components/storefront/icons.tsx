import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { ArrowClockwiseIcon } from '@phosphor-icons/react/dist/csr/ArrowClockwise'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import { CheckIcon } from '@phosphor-icons/react/dist/csr/Check'
import { CircleDashedIcon } from '@phosphor-icons/react/dist/csr/CircleDashed'
import { ClockIcon } from '@phosphor-icons/react/dist/csr/Clock'
import { DeviceMobileIcon } from '@phosphor-icons/react/dist/csr/DeviceMobile'
import { DownloadSimpleIcon } from '@phosphor-icons/react/dist/csr/DownloadSimple'
import { QuestionIcon } from '@phosphor-icons/react/dist/csr/Question'
import { WifiHighIcon } from '@phosphor-icons/react/dist/csr/WifiHigh'
import { WifiSlashIcon } from '@phosphor-icons/react/dist/csr/WifiSlash'
import { XIcon } from '@phosphor-icons/react/dist/csr/X'
import type { StateIcon } from '../../lib/health-view'

export type IconName = StateIcon | 'wi' | 'wo' | 'up' | 'dl' | 'ph'

// Phosphor, one weight (bold) to sit beside the 800 and 900 display type.
// Per-icon imports keep the bundle to these eleven glyphs.
const GLYPHS: Record<IconName, PhosphorIcon> = {
  ok: CheckIcon,
  re: ArrowClockwiseIcon,
  x: XIcon,
  q: QuestionIcon,
  cl: ClockIcon,
  ci: CircleDashedIcon,
  wi: WifiHighIcon,
  wo: WifiSlashIcon,
  up: ArrowUpRightIcon,
  dl: DownloadSimpleIcon,
  ph: DeviceMobileIcon,
}

export function Icon({ name }: { name: IconName }) {
  const Glyph = GLYPHS[name]
  return <Glyph className="icon" weight="bold" aria-hidden="true" focusable="false" />
}
