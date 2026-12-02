'use client'

import './status.css'

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="status-page">
      <h1>Terjadi kesalahan.</h1>
      <p>Muat ulang halaman. Bila masih terjadi, hubungi admin cabang.</p>
      <button type="button" onClick={() => reset()}>
        Coba lagi
      </button>
    </main>
  )
}
