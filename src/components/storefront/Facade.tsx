import type { ReactNode } from 'react'
import { STATE_ICON, STATE_WORD, type HealthView } from '../../lib/health-view'
import { Icon } from './icons'

const YEAR = new Date().getFullYear()

export function Sign() {
  return (
    <div className="sign">
      <span className="lamp lamp--l" aria-hidden="true" />
      <span className="lamp lamp--r" aria-hidden="true" />
      <p className="sign__name">KOPDIG</p>
      <p className="sign__sub">
        Koperasi Digital
        <br />
        Portal Perangkat
      </p>
    </div>
  )
}

export function Awning() {
  return (
    <svg className="awning" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="awning-tile" width="121.727" height="124" patternUnits="userSpaceOnUse">
          <rect className="awning__shade" x="0" y="78" width="121.727" height="46" />
          <circle className="awning__shade-2" cx="30.432" cy="91" r="30.182" />
          <circle className="awning__shade-2" cx="91.295" cy="91" r="30.182" />
          <rect className="awning__a" x="0" y="0" width="60.864" height="78" />
          <circle className="awning__a" cx="30.432" cy="78" r="30.182" />
          <rect className="awning__b" x="60.864" y="0" width="60.864" height="78" />
          <circle className="awning__b" cx="91.295" cy="78" r="30.182" />
        </pattern>
      </defs>
      <rect width="100%" height="124" fill="url(#awning-tile)" />
    </svg>
  )
}

export function Bay({ variant, children }: { variant: 'door' | 'window'; children: ReactNode }) {
  return (
    <div className={`bay bay--${variant}`}>
      <div className="bay__frame">
        <div className="bay__glass">
          <svg className="bay__glint" viewBox="0 0 292 284" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M35 0H81L-4 284H-50Z" />
            <path d="M113 0H133L48 284H28Z" />
          </svg>
          {children}
        </div>
        {variant === 'door' && (
          <div className="bay__panel" aria-hidden="true">
            <span className="bay__handle" />
          </div>
        )}
      </div>
      {variant === 'window' && (
        <>
          <div className="bay__sill" aria-hidden="true" />
          <div className="bay__riser" aria-hidden="true">
            <svg viewBox="0 0 292 70" preserveAspectRatio="none" focusable="false">
              <path d="M0 35H292M52 0V70M104 0V70M156 0V70M208 0V70M260 0V70" />
            </svg>
          </div>
        </>
      )}
    </div>
  )
}

export function StatePlate({ view }: { view: HealthView }) {
  return (
    <div className="plate-hang" aria-hidden="true">
      <div className={`plate plate--${view.key}`}>
        <span className="plate__small">Backend</span>
        <b className="plate__word">
          <Icon name={STATE_ICON[view.key]} />
          {STATE_WORD[view.key].toUpperCase()}
        </b>
      </div>
    </div>
  )
}

export function Pavement({ showHint }: { showHint: boolean }) {
  return (
    <div className="pave">
      <svg className="pave__tiles" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 62H1440M0 0V120M120 0V120M240 0V120M360 0V120M480 0V120M600 0V120M720 0V120M840 0V120M960 0V120M1080 0V120M1200 0V120M1320 0V120M1440 0V120" />
      </svg>
      {showHint && <p className="hint">Tekan 1, 2, atau 3 untuk membuka.</p>}
    </div>
  )
}

function Planter({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 80 140" aria-hidden="true" focusable="false">
      <rect className="planter__pot" x="6" y="76" width="60" height="64" rx="6" />
      <circle className="planter__leaf" cx="36" cy="50" r="34" />
      <circle className="planter__leaf" cx="12" cy="68" r="24" />
      <circle className="planter__leaf" cx="62" cy="66" r="26" />
    </svg>
  )
}

export function Floor() {
  return (
    <footer className="floor">
      <svg className="floor__tiles" viewBox="0 0 1440 158" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 80H1440M0 0V158M120 0V158M240 0V158M360 0V158M480 0V158M600 0V158M720 0V158M840 0V158M960 0V158M1080 0V158M1200 0V158M1320 0V158M1440 0V158" />
      </svg>
      <Planter className="planter planter--l" />
      <Planter className="planter planter--r" />
      <p className="floor__note">© {YEAR} KOPDIG. Koperasi Digital.</p>
    </footer>
  )
}
