import { CONFIG } from '../config'

export type ClientKey = '1' | '2' | '3'

export interface ClientSpec {
  key: ClientKey
  title: string
  forRole: string
  connectivity: 'online' | 'offline'
  bullets: readonly string[]
  action: string
  actionIcon: 'up' | 'dl' | 'ph'
  /** Empty means not configured: the notice renders inert and is never a link. */
  url: string
}

export const CLIENTS: readonly ClientSpec[] = [
  {
    key: '1',
    title: 'Web',
    forRole: 'Untuk Manajemen & kasir',
    connectivity: 'online',
    bullets: ['Dashboard manajemen', 'POS kasir online', 'Laporan'],
    action: 'Buka',
    actionIcon: 'up',
    url: CONFIG.WEB_URL,
  },
  {
    key: '2',
    title: 'Desktop',
    forRole: 'Untuk Terminal kasir',
    connectivity: 'offline',
    bullets: ['Terminal kasir utama', 'Bekerja offline saat koneksi terputus'],
    action: 'Unduh Penginstal',
    actionIcon: 'dl',
    url: CONFIG.DESKTOP_URL,
  },
  {
    key: '3',
    title: 'Mobile',
    forRole: 'Untuk Pemilik & admin',
    connectivity: 'online',
    bullets: ['Pantau transaksi', 'Pantau stok'],
    action: 'Pasang',
    actionIcon: 'ph',
    url: CONFIG.MOBILE_URL,
  },
]
