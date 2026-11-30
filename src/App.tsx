import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useReducedMotion } from 'motion/react'
import { CONFIG } from './config'
import { ClientCard } from './components/ClientCard'
import { HealthWidget } from './components/HealthWidget'
import { MonitorIcon, SmartphoneIcon, StoreIcon } from './components/icons'
import { AnimatedGridPattern } from './components/ui/animated-grid-pattern'
import { MagicCard } from './components/ui/magic-card'
import { BlurFade } from './components/ui/blur-fade'
import { ShineBorder } from './components/ui/shine-border'
import { AnimatedShinyText } from './components/ui/animated-shiny-text'
import { NoiseTexture } from './components/ui/noise-texture'
import { HeroMesh } from './components/HeroMesh'

const YEAR = new Date().getFullYear()

type KeyId = '1' | '2' | '3'

interface ClientSpec {
  key: KeyId
  title: string
  description: string
  icon: typeof StoreIcon
  url: string
  actionLabel: string
  role: string
}

const CLIENTS: readonly ClientSpec[] = [
  {
    key: '1',
    title: 'Web',
    description: 'Dashboard manajemen, POS kasir online, dan laporan. Akses dari browser.',
    icon: StoreIcon,
    url: CONFIG.WEB_URL,
    actionLabel: 'Buka',
    role: 'Manajemen & kasir',
  },
  {
    key: '2',
    title: 'Desktop',
    description: 'Terminal kasir utama. Bekerja offline saat koneksi terputus.',
    icon: MonitorIcon,
    url: CONFIG.DESKTOP_URL,
    actionLabel: 'Unduh Penginstal',
    role: 'Terminal kasir',
  },
  {
    key: '3',
    title: 'Mobile',
    description: 'Pantau transaksi dan stok dari ponsel kapan saja.',
    icon: SmartphoneIcon,
    url: CONFIG.MOBILE_URL,
    actionLabel: 'Pasang',
    role: 'Pemilik & admin',
  },
] as const

export default function App() {
  const [activeKey, setActiveKey] = useState<KeyId | null>(null)
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('')
  const [shortcutsEnabled, setShortcutsEnabled] = useState(true)
  const revealRoot = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  const handleLaunch = useCallback((client: ClientSpec) => {
    setActiveKey(client.key)
    window.setTimeout(() => setActiveKey(null), 380)

    const anchor = document.querySelector<HTMLAnchorElement>(
      `a[data-client="${client.key}"]`,
    )
    if (anchor) {
      setLiveAnnouncement(`Membuka klien ${client.title}`)
      anchor.click()
    } else {
      setLiveAnnouncement(`Klien ${client.title} belum dikonfigurasi`)
    }
  }, [])

  const toggleShortcuts = useCallback(() => {
    setShortcutsEnabled((prev) => !prev)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        !shortcutsEnabled ||
        event.repeat ||
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        (event.target instanceof HTMLElement && event.target.isContentEditable)
      ) {
        return
      }

      const client = CLIENTS.find((c) => c.key === event.key)
      if (client) {
        event.preventDefault()
        handleLaunch(client)
        return
      }

      if (event.key === 'r' || event.key === 'R') {
        const retry = document.querySelector<HTMLButtonElement>(
          '[aria-label="Periksa ulang status backend"]',
        )
        if (retry && !retry.disabled) {
          event.preventDefault()
          retry.click()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleLaunch, shortcutsEnabled])

  // GSAP headline reveal (only on non-reduced-motion)
  useEffect(() => {
    if (reduced || !revealRoot.current) return
    const ctx = gsap.context(() => {
      const letters = revealRoot.current!.querySelectorAll('[data-reveal="letter"]')
      gsap.from(letters, {
        yPercent: 55,
        opacity: 0,
        filter: 'blur(10px)',
        duration: 0.75,
        stagger: 0.018,
        ease: 'power4.out',
      })
    }, revealRoot)
    return () => ctx.revert()
  }, [reduced])

  const isReduced = reduced

  return (
    <main className="relative min-h-screen overflow-hidden bg-background" data-reveal-root>
      {/* Background layers (fixed, behind everything) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {!isReduced && <HeroMesh />}
        {!isReduced && <AnimatedGridPattern numSquares={18} duration={5} maxOpacity={0.4} />}
        <div
          aria-hidden="true"
          className="glow-orb pointer-events-none absolute right-[-40%] top-[-6%] h-[560px] w-[560px] rounded-full bg-accent/10"
        />
        <div
          aria-hidden="true"
          className="glow-orb pointer-events-none absolute bottom-[-12%] left-[-10%] h-[420px] w-[420px] rounded-full bg-accent/10 animate-float-gentle"
        />
        {!isReduced && <NoiseTexture frequency={0.85} slope={0.12} noiseOpacity={0.035} />}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-8 sm:px-10 sm:py-12 lg:py-14">
        {/* --- HEADER --- */}
        <header className="mb-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-accent text-white">
              <ShineBorder borderWidth={1} shineColor={['#ecfdf5', '#059669', '#34d399']} duration={8} />
              <StoreIcon />
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-accent-strong uppercase">
                <AnimatedShinyText className="select-none">KOPDIG</AnimatedShinyText>
              </p>
              <p className="text-sm font-semibold text-foreground">Portal Perangkat</p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleShortcuts}
            aria-pressed={shortcutsEnabled}
            className={`hidden items-center gap-2 rounded-md border border-border bg-card-bg px-2.5 py-1 text-xs transition-colors sm:flex hover:border-accent/50 hover:bg-accent-surface/60 active:scale-95 motion-reduce:active:scale-100 ${
              shortcutsEnabled ? 'text-secondary' : 'text-muted underline underline-offset-4'
            }`}
          >
            <span className="font-medium">
              {shortcutsEnabled ? 'Pintasan aktif' : 'Pintasan mati'}
            </span>
            {shortcutsEnabled && (
              <>
                <kbd className="keycap">1</kbd>
                <kbd className="keycap">2</kbd>
                <kbd className="keycap">3</kbd>
                <kbd className="keycap">R</kbd>
              </>
            )}
          </button>
        </header>

        {/* --- HERO --- */}
        <div className="mb-10">
          <h1 className="text-balance text-[clamp(1.85rem,5vw,3rem)] font-bold leading-[1.08] tracking-[-0.022em] text-foreground sm:text-4xl lg:text-[2.75rem]">
            <span className="sr-only">Koperasi Digital</span>
            <span aria-hidden="true">
              {'Koperasi Digital'.split('').map((ch, i) => (
                <span
                  key={i}
                  data-reveal="letter"
                  className={ch === ' ' ? 'inline-block w-[0.25em]' : 'inline'}
                >
                  {ch}
                </span>
              ))}
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            Satu portal untuk semua perangkat KOPDIG. Pilih klien sesuai perangkat Anda.
          </p>
        </div>

        {/* --- STATUS LEGEND (role chips above cards) --- */}
        <div className="mb-4 flex flex-wrap gap-2">
          {CLIENTS.map((client) => (
            <span
              key={client.key}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card-bg px-2.5 py-1 text-[11px] font-medium text-secondary"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  client.url ? 'bg-accent' : 'bg-muted/60'
                }`}
                aria-hidden="true"
              />
              {client.title} · <span className="text-foreground">{client.role}</span>
            </span>
          ))}
        </div>

        {/* --- CLIENT CARDS --- */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CLIENTS.map((client, index) => {
            const Icon = client.icon
            return (
              <BlurFade
                key={client.key}
                delay={0.06 + index * 0.08}
                offset={10}
                direction="up"
                blur="6px"
              >
                <MagicCard gradientFrom="#059669" gradientTo="#34d399" gradientOpacity={0.42}>
                  <ClientCard
                    title={client.title}
                    description={client.description}
                    icon={<Icon />}
                    url={client.url}
                    actionLabel={client.actionLabel}
                    shortcutKey={client.key}
                    pressed={activeKey === client.key}
                  />
                </MagicCard>
              </BlurFade>
            )
          })}
        </div>

        {/* Live region for accelerator announcements */}
        <div aria-live="polite" aria-atomic="true" data-live="accelerator" className="sr-only">
          {liveAnnouncement}
        </div>

        {/* --- HEALTH BAND --- */}
        <div
          data-reveal="group"
          className="mt-9 w-full rounded-xl border border-border bg-card-bg px-5 py-4 shadow-sm"
        >
          <HealthWidget />
        </div>

        {/* --- FOOTER --- */}
        <footer className="mt-10 border-t border-hairline pt-4 text-center text-xs text-secondary">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            © {YEAR} KOPDIG — Hub Portal
          </span>
        </footer>
      </div>
    </main>
  )
}
