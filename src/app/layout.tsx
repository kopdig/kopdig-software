import type { Metadata, Viewport } from 'next'
import '../index.css'
import './fonts'

export const metadata: Metadata = {
  title: 'KOPDIG: Portal Perangkat',
  description: 'Portal KOPDIG: satu URL untuk membuka aplikasi Web, Desktop, dan Mobile serta memeriksa status backend.',
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' },
}

export const viewport: Viewport = { themeColor: '#e3f3eb', colorScheme: 'light' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}
