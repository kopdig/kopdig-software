'use client'

import '../index.css'
import './status.css'

// Replaces the root layout when it fails, so it renders its own html and body.
export default function GlobalErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="id">
      <body>
        <main className="status-page">
          <h1>Terjadi kesalahan.</h1>
          <p>Muat ulang halaman. Bila masih terjadi, hubungi admin cabang.</p>
          <button type="button" onClick={() => reset()}>
            Coba lagi
          </button>
        </main>
      </body>
    </html>
  )
}
