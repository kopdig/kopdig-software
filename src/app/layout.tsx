import '../index.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="color-scheme" content="light" />
        <meta
          name="description"
          content="Portal KOPDIG: satu URL untuk membuka aplikasi Web, Desktop, dan Mobile serta memeriksa status backend."
        />
        <title>KOPDIG: Portal Perangkat</title>
        <meta name="theme-color" content="#e3f3eb" />
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}
