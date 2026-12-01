import type { ReactNode } from 'react'
import { CONFIG } from '../../config'
import type { HealthKey } from '../../lib/health-view'
import { StatusStamp } from './Stamp'

const ROLES: readonly { title: string; text: string; go: ReactNode; sticky?: boolean }[] = [
  {
    title: 'Kasir',
    text: 'Memakai terminal kasir setiap hari untuk transaksi dan laporan.',
    go: (
      <>
        ambil nomor <span className="circ">2</span> Desktop
      </>
    ),
  },
  {
    title: 'Admin dan kasir senior',
    text: 'Mengawasi operasional cabang dan perlu akses cepat ke semua aplikasi.',
    go: (
      <>
        nomor{' '}
        <span className="circs">
          <span className="circ">1</span> <span className="circ">2</span> <span className="circ">3</span>
        </span>
      </>
    ),
  },
  {
    title: 'Pemilik dan pengelola',
    text: 'Memantau transaksi dan stok dari ponsel.',
    go: (
      <>
        nomor <span className="circ">3</span>
      </>
    ),
  },
  {
    title: 'Anggota koperasi',
    text: 'Satu halaman untuk membuka aplikasi yang sesuai peran.',
    go: 'pilih satu',
    sticky: true,
  },
]

const RULES: readonly { state: HealthKey; text: string }[] = [
  { state: 'ok', text: 'Pemeriksaan terakhir mendapat jawaban yang sehat.' },
  { state: 'bad', text: 'Periksa koneksi, lalu coba lagi. Bila berulang, hubungi admin cabang.' },
  { state: 'unk', text: 'Alamat pemeriksaan tidak ditemukan atau butuh izin. Hubungi admin cabang.' },
  { state: 'old', text: 'Status tidak diperbarui otomatis. Tekan Periksa ulang untuk yang terbaru.' },
  { state: 'chk', text: 'Menunggu jawaban backend, paling lama 5 detik.' },
  { state: 'off', text: 'Pemeriksaan otomatis mati. Tekan Periksa ulang untuk memeriksa.' },
]

export function NoticeBoard() {
  return (
    <section className="papan" aria-label="Papan informasi">
      <svg className="pend" viewBox="0 0 1440 104" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
        <g className="pend__lamp">
          <path d="M330 0V54" />
          <path className="pend__cone" d="M310 54h40l-8 24h-24z" />
        </g>
        <g className="pend__lamp">
          <path d="M1110 0V54" />
          <path className="pend__cone" d="M1090 54h40l-8 24h-24z" />
        </g>
      </svg>
      <div className="frame">
        <div className="frame__plate" aria-hidden="true">
          <b>KOPDIG</b>
          <span>Papan informasi</span>
        </div>
        <div className="felt">
          <section className="row" aria-labelledby="roles-title">
            <h2 className="strip" id="roles-title">
              Siapa membuka apa
            </h2>
            <div className="roles">
              {ROLES.map((role) => (
                <article key={role.title} className={role.sticky ? 'card role role--sticky' : 'card role'}>
                  <i className="pin" aria-hidden="true" />
                  <h3>{role.title}</h3>
                  <p>{role.text}</p>
                  <p className="go">{role.go}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="row" aria-labelledby="rules-title">
            <h2 className="strip" id="rules-title">
              Pintasan dan status
            </h2>
            <div className="r3">
              <article className="card rules">
                <i className="pin" aria-hidden="true" />
                <h3>Membaca status</h3>
                <p className="lead-hand">
                  {CONFIG.ENABLE_HEALTH_FETCH
                    ? 'Status dicek sekali saat halaman dibuka.'
                    : 'Status hanya dicek saat Anda menekan Periksa ulang.'}
                </p>
                <div className="rgrid">
                  {RULES.map((rule, index) => (
                    <div className="rule" key={rule.state}>
                      <span className="rule__no" aria-hidden="true">
                        {index + 1}
                      </span>
                      <StatusStamp state={rule.state} />
                      <p>{rule.text}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="card flyer">
                <i className="pin" aria-hidden="true" />
                <h3 className="flyer__head">Pintasan keyboard</h3>
                <div className="flyer__body">
                  <ul className="keyl" role="list">
                    <li>
                      <kbd>1</kbd>Buka Web
                    </li>
                    <li>
                      <kbd>2</kbd>Unduh Desktop
                    </li>
                    <li>
                      <kbd>3</kbd>Pasang Mobile
                    </li>
                    <li>
                      <kbd>R</kbd>Periksa ulang
                    </li>
                  </ul>
                  <p>Pintasan tidak aktif saat Anda mengetik, dan bisa dimatikan dari pojok atas halaman.</p>
                </div>
                <div className="slits" aria-hidden="true">
                  <div>
                    <span>
                      <b>1</b> Buka Web
                    </span>
                  </div>
                  <div>
                    <span>
                      <b>2</b> Unduh Desktop
                    </span>
                  </div>
                  <div>
                    <span>
                      <b>3</b> Pasang Mobile
                    </span>
                  </div>
                  <div>
                    <span>
                      <b>R</b> Periksa ulang
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <div className="r4">
            <article className="card help">
              <i className="pin" aria-hidden="true" />
              <p>Status tidak membaik setelah periksa ulang? Hubungi admin cabang.</p>
            </article>
            <p className="nameplate">Papan informasi KOPDIG</p>
          </div>
        </div>
      </div>
    </section>
  )
}
