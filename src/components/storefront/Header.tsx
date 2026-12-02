export function Titleblock() {
  return (
    <div className="titleblock">
      <h1 id="hero-title">
        <span className="sr-only">KOPDIG: </span>
        Pilih aplikasi sesuai
        <br />
        peran Anda.
      </h1>
      <p className="lead">Desktop bekerja offline saat koneksi terputus.</p>
    </div>
  )
}

export function ShortcutSwitch({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <div className={on ? 'keys' : 'keys is-off'}>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Pintasan keyboard"
        className="switch"
        onClick={onToggle}
      >
        <span>Pintasan keyboard</span>
        <span className="switch__track" aria-hidden="true">
          <span className="switch__knob" />
        </span>
        <span className="switch__state">{on ? 'aktif' : 'mati'}</span>
      </button>
      <span className="keys__chips" aria-hidden="true">
        <kbd>1</kbd>
        <kbd>2</kbd>
        <kbd>3</kbd>
        <kbd>R</kbd>
      </span>
    </div>
  )
}
