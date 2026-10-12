import { CONFIG } from './config'
import { ClientCard } from './components/ClientCard'
import { HealthWidget } from './components/HealthWidget'
import { MonitorIcon, SmartphoneIcon, StoreIcon } from './components/icons'
/** Year for copyright footer, computed once at module load. */
const YEAR = new Date().getFullYear()

export default function App() {
  return (
    <main className="min-h-screen bg-background px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-white">
            <StoreIcon />
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-widest text-accent-strong uppercase">
              KOPDIG
            </p>
            <p className="text-sm font-semibold text-foreground">Portal Perangkat</p>
          </div>
        </header>

        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Koperasi Digital
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-secondary">
          Satu portal untuk semua perangkat KOPDIG. Pilih klien sesuai perangkat Anda.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <ClientCard
            title="Web"
            description="Dashboard admin, POS kasir, dan laporan. Jalankan di browser."
            icon={<StoreIcon />}
            url={CONFIG.WEB_URL}
          />
          <ClientCard
            title="Desktop"
            description="Aplikasi kasir offline-first untuk terminal kasir."
            icon={<MonitorIcon />}
            url={CONFIG.DESKTOP_URL}
          />
          <ClientCard
            title="Mobile"
            description="Pantau transaksi dan stok dari HP."
            icon={<SmartphoneIcon />}
            url={CONFIG.MOBILE_URL}
          />
        </div>

        <HealthWidget />

        <footer className="mt-12 border-t border-border pt-4 text-center text-xs text-secondary">
          © {YEAR} KOPDIG. Hub Portal
        </footer>
      </div>
    </main>
  )
}
