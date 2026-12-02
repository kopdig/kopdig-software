'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { CONFIG } from './config'
import { useHealthStatus } from './hooks/useHealthStatus'
import { useNow } from './hooks/useNow'
import { useShopMotion } from './hooks/useShopMotion'
import { CLIENTS, type ClientKey, type ClientSpec } from './lib/clients'
import { deriveHealthView } from './lib/health-view'
import { startSmoothScroll } from './lib/smooth-scroll'
import { ShortcutSwitch, Titleblock } from './components/storefront/Header'
import { Awning, Bay, Floor, Pavement, Sign, StatePlate } from './components/storefront/Facade'
import { InfoBoard } from './components/storefront/InfoBoard'
import { Notice } from './components/storefront/Notice'
import { NoticeBoard } from './components/storefront/NoticeBoard'
import './components/storefront/storefront.css'

const FLASH_MS = 380
const CLOCK_TICK_MS = 60_000
// The key hint only makes sense when at least one client can actually open.
const ANY_CONFIGURED = CLIENTS.some((client) => client.url.trim().length > 0)

interface Announcement {
  id: number
  text: string
}

function isEditable(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLElement && target.isContentEditable)
  )
}

export default function App({ year }: { year: number }) {
  const health = useHealthStatus()
  const { refetch, loading } = health
  const now = useNow(CLOCK_TICK_MS)
  const view = deriveHealthView(health, CONFIG.ENABLE_HEALTH_FETCH, now)
  const pageRef = useRef<HTMLElement>(null)
  useShopMotion(pageRef, view.key)
  // Momentum wheel scrolling lasts as long as the page; the cleanup keeps StrictMode from starting two.
  useEffect(() => startSmoothScroll(), [])

  const [shortcutsOn, setShortcutsOn] = useState(true)
  const [pressedKey, setPressedKey] = useState<ClientKey | null>(null)
  // A new id remounts the text node, so a repeated message is announced again.
  const [announcement, setAnnouncement] = useState<Announcement>({ id: 0, text: '' })
  const flashTimer = useRef<number | undefined>(undefined)

  const press = useCallback((client: ClientSpec, text: string) => {
    window.clearTimeout(flashTimer.current)
    setPressedKey(client.key)
    setAnnouncement((prev) => ({ id: prev.id + 1, text }))
    flashTimer.current = window.setTimeout(() => setPressedKey(null), FLASH_MS)
  }, [])

  useEffect(() => () => window.clearTimeout(flashTimer.current), [])

  // Mouse or keyboard activation of a configured link.
  const activate = useCallback(
    (client: ClientSpec) => press(client, `Membuka ${client.title} di tab baru.`),
    [press],
  )

  // Keyboard launch clicks the same anchor as a mouse, so both paths share one announcement.
  const launch = useCallback(
    (client: ClientSpec) => {
      const anchor = document.querySelector<HTMLAnchorElement>(`a[data-client="${client.key}"]`)
      if (anchor) {
        anchor.click()
        return
      }
      press(client, `${client.title} belum tersedia. Hubungi admin cabang.`)
    },
    [press],
  )

  useEffect(() => {
    if (!shortcutsOn) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.repeat ||
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        isEditable(event.target)
      ) {
        return
      }
      const client = CLIENTS.find((c) => c.key === event.key)
      if (client) {
        event.preventDefault()
        launch(client)
        return
      }
      if ((event.key === 'r' || event.key === 'R') && !loading) {
        event.preventDefault()
        refetch()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [shortcutsOn, launch, loading, refetch])

  const toggleShortcuts = useCallback(() => setShortcutsOn((on) => !on), [])

  return (
    <>
      <main className="page" ref={pageRef}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="top">
            <div className="top__inner">
              <Titleblock />
              <Sign />
              <img className="brand-mark" src="/kopdig-mark.svg" alt="Logo KOPDIG" width="120" height="120" />
              <ShortcutSwitch on={shortcutsOn} onToggle={toggleShortcuts} />
            </div>
          </div>
          <div className="front">
            <div className="front__inner">
              <div className="rail" aria-hidden="true" />
              <Awning />
              <StatePlate view={view} />
              <div className="bays">
                <InfoBoard view={view} shortcutsOn={shortcutsOn} onRetry={refetch} />
                {CLIENTS.map((client) => (
                  <Bay key={client.key} variant={client.key === '1' ? 'door' : 'window'}>
                    <Notice
                      client={client}
                      pressed={pressedKey === client.key}
                      shortcutsOn={shortcutsOn}
                      onActivate={activate}
                    />
                  </Bay>
                ))}
              </div>
            </div>
          </div>
          <Pavement showHint={shortcutsOn && ANY_CONFIGURED} />
        </section>
        <NoticeBoard />
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          <span key={announcement.id}>{announcement.text}</span>
        </p>
      </main>
      <Floor year={year} />
    </>
  )
}
