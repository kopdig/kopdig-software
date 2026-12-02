import type { Metadata } from 'next'
import './status.css'

// Replaces the root title, so the 404 page has one title tag in Indonesian.
export const metadata: Metadata = {
  title: 'Halaman tidak ditemukan: KOPDIG',
}

export default function NotFound() {
  return (
    <main className="status-page">
      <h1>Halaman tidak ditemukan.</h1>
      <p>Halaman yang Anda cari tidak ditemukan.</p>
      <a href="/">Kembali ke portal</a>
    </main>
  )
}
