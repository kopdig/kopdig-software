import type { Metadata, Viewport } from 'next'
import { connection } from 'next/server'
import '../index.css'
import './fonts'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { IS_INDEXABLE, SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN, SITE_TITLE } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_ORIGIN },
  robots: IS_INDEXABLE ? undefined : { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'id_ID',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_ORIGIN,
  },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = { themeColor: '#e3f3eb', colorScheme: 'light' }

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Per-request rendering, so the proxy's CSP nonce reaches Next's own scripts.
  await connection()
  return (
    <html lang="id">
      <head>
        {/* Without scripts nothing lifts the pre-hydration hold in storefront.css, so end it at once. */}
        <noscript>
          <style>{'html{--shop-hold:0s}'}</style>
        </noscript>
      </head>
      <body>
        <div id="root">{children}</div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
