# KOPDIG Device Hub

## Context

`kopdig-software` is a greenfield repo (no code, no commits) sitting alongside four KOPDIG repos: `kopdig-web` (Next.js 16 + React 19 + Tailwind 4), `kopdig-desktop` (Electron + React 19 + TS + Vite + Tailwind 4), `kopdig-mobile` (Flutter), `kopdig-backend` (ElysiaJS + Supabase). The hub is a standalone web app that serves as a device portal: shows all three KOPDIG clients (Web, Desktop, Mobile), launches the selected one, and includes a backend health widget. The page matches the KOPDIG design system (emerald `#059669` accent, slate `#0f172a` foreground, Geist Sans font, no shadows, flat surfaces).

This plan creates the app via `bun create vite` (React + TS template) plus post-scaffold edits. The repo already contains `.git/`, `.serena/`, `DESIGN.md`, `PRODUCT.md`, and `KOPDIG_DEVICE_HUB_PLAN.md`, which MUST be preserved. Note: `bun create vite . --overwrite` on bun 1.4.0 is DESTRUCTIVE in this repo: it deletes every directory entry except `.git/` (verified in a sandbox). Because the repo has zero commits, that loss is unrecoverable. Do NOT run it here.

## Approach

### Step 1 — Scaffold (safe copy, not `--overwrite`)

Scaffold the template into a throwaway temp dir, then copy only the generated
template files into `kopdig-software`. Never run `--overwrite` inside this repo.

```bash
SCAFFOLD=$(mktemp -d /tmp/kopdig-scaffold.XXXXXX)
cd "$SCAFFOLD" && bun create vite@latest . --template react-ts
# Copy only generated files; leave design artifacts, .git, and tool dirs untouched.
cd /path/to/kopdig-software
cp "$SCAFFOLD"/{index.html,.oxlintrc.json,package.json,tsconfig.json,tsconfig.app.json,tsconfig.node.json,vite.config.ts} .
cp -r "$SCAFFOLD"/src "$SCAFFOLD"/public .
```

Then run `bun install` (the template does not install dependencies itself).
The resulting tree adds the template files alongside the preserved design docs:

```
.git/
.serena/
KOPDIG_DEVICE_HUB_PLAN.md
package.json
bun.lock
index.html
tsconfig.json / tsconfig.app.json / tsconfig.node.json
vite.config.ts
src/
  main.tsx
  index.css
  App.tsx
  App.css
  assets/{hero.png,react.svg,vite.svg}
public/
  favicon.svg
  icons.svg
.oxlintrc.json
README.md
```

### Step 2 — Install + add Tailwind

```bash
bun install
bun add -d tailwindcss@^4.3.3 @tailwindcss/vite@^4.3.3
```

Tailwind v4.3.3 matches the ecosystem (kopdig-web and kopdig-desktop).

### Step 3 — Edit `package.json`

Replace with exact content (name, scripts, dependencies; lock file versions follow bun install):

```json
{
  "name": "kopdig-software",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "typecheck": "tsc -b",
    "lint": "oxlint src"
  },
  "dependencies": {
    "react": "^19.2.8",
    "react-dom": "^19.2.8"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.3.3",
    "@types/react": "^19.2.18",
    "@types/react-dom": "^19.2.7",
    "@vitejs/plugin-react": "^6.1.1",
    "oxlint": "^1.81.0",
    "tailwindcss": "^4.3.3",
    "typescript": "~6.0.2",
    "vite": "^8.3.0"
  }
}
```

Keep the existing `README.md` deleted — it's template boilerplate. The template's `src/assets/` dir is also deleted (see Step 8). The `public/` dir retains `favicon.svg` (referenced by `index.html`) while `icons.svg` is removed.

### Step 4 — Edit `vite.config.ts`

Add `tailwindcss()` plugin from `@tailwindcss/vite` to the plugins array:

```ts
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### Step 5 — Edit `index.html`

Set `lang="id"`, update `<title>` to "KOPDIG: Portal Perangkat", add Geist Sans preload link:

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>KOPDIG: Portal Perangkat</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Step 6 — Replace `src/index.css`

Replace the entire file with the KOPDIG design tokens + Tailwind import (no leftover template styles):

```css
@import 'tailwindcss';

:root {
  --font-sans: 'Geist', system-ui, sans-serif;
  --font-mono: ui-monospace, 'Cascadia Code', 'Fira Code', monospace;

  --color-background: #f8fafc;
  --color-foreground: #0f172a;
  --color-accent: #059669;
  --color-accent-hover: #047857;
  --color-accent-surface: #ecfdf5;
  --color-border: #e2e8f0;
  --color-muted: #94a3b8;
  --color-card-bg: #ffffff;
}

@theme inline {
  --color-background: var(--color-background);
  --color-foreground: var(--color-foreground);
  --color-accent: var(--color-accent);
  --color-accent-hover: var(--color-accent-hover);
  --color-accent-surface: var(--color-accent-surface);
  --color-border: var(--color-border);
  --color-muted: var(--color-muted);
  --color-card-bg: var(--color-card-bg);
  --font-sans: var(--font-sans);
}

body {
  margin: 0;
  font-family: var(--font-sans);
  background: var(--color-background);
  color: var(--color-foreground);
}

:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
```

### Step 7 — Replace `src/App.tsx`

Portal layout with three `ClientCard` components and a `HealthWidget`:

```tsx
import { CONFIG } from './config'
import { ClientCard } from './components/ClientCard'
import { HealthWidget } from './components/HealthWidget'
import { MonitorIcon, SmartphoneIcon, StoreIcon } from './components/icons'

export default function App() {
  return (
    <main className="min-h-screen bg-background px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
            <StoreIcon />
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-widest text-accent uppercase">
              KOPDIG
            </p>
            <p className="text-sm font-semibold text-foreground">Portal Perangkat</p>
          </div>
        </header>

        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Koperasi Digital
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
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

        <footer className="mt-12 border-t border-border pt-4 text-center text-xs text-muted">
          © {new Date().getFullYear()} KOPDIG. Hub Portal v0.1
        </footer>
      </div>
    </main>
  )
}
```

### Step 8 — Delete scaffold noise

Remove these template artifacts (all unused by the portal). Note: `public/favicon.svg` is retained because `index.html` links it; the other `public/` entry (`icons.svg`) is removed.

```bash
rm -f README.md
rm -rf public/icons.svg src/assets/ src/App.css
```

Keep `.oxlintrc.json` as-is (has the two useful React rules).

### Step 9 — Create `src/config.ts`

```ts
export const CONFIG = {
  /** Web admin/POS dashboard — replace with real URL before shipping */
  WEB_URL: '',
  /** Desktop installer/download URL — replace when ready */
  DESKTOP_URL: '',
  /** Mobile store/APK download URL — replace when ready */
  MOBILE_URL: '',
  /** Backend health endpoint. Relative path; must be on same origin or CORS-enabled. */
  BACKEND_HEALTH_URL: '/api/health',
  /** When true, the health widget performs a live fetch. False = static stub. */
  ENABLE_HEALTH_FETCH: false,
}
```

### Step 10 — Create `src/components/icons.tsx`

Three inline SVG icons (no external library dependency). Store, Monitor, Smartphone paths:

```tsx
export function StoreIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h2.625a1 1 0 0 1 .98.772L7 10h10l.395-3.228A1 1 0 0 1 18.375 6H21" />
      <path d="M9.8 13.5h4.4a2 2 0 0 0 .7-3.87l-1.6-1a2 2 0 0 0-2.4 0l-1.6 1a2 2 0 0 0 .7 3.87Z" />
      <circle cx="10" cy="16" r="0.5" fill="currentColor" />
      <circle cx="14" cy="16" r="0.5" fill="currentColor" />
    </svg>
  )
}

export function MonitorIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  )
}

export function SmartphoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  )
}
```

### Step 11 — Create `src/components/ClientCard.tsx`

Card with auto link/coming-soon behavior driven by `url` prop:

```tsx
import type { ReactNode } from 'react'

interface Props {
  title: string
  description: string
  icon: ReactNode
  url?: string
  badge?: string
}

export function ClientCard({ title, description, icon, url, badge }: Props) {
  const hasUrl = Boolean(url && url.length > 0)
  const status = hasUrl ? 'Siap' : 'Segera Hadir'

  return (
    <div
      className={`flex flex-col rounded-xl border p-6 bg-card-bg ${
        hasUrl
          ? 'cursor-pointer border-accent/20 hover:border-accent'
          : 'border-border opacity-60'
      }`}
      onClick={hasUrl ? () => window.open(url, '_blank') : undefined}
      role={hasUrl ? 'link' : undefined}
      tabIndex={hasUrl ? 0 : -1}
      onKeyDown={
        hasUrl
          ? (e) => {
              if (e.key === 'Enter') window.open(url!, '_blank')
            }
          : undefined
      }
      aria-disabled={!hasUrl}
    >
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-surface text-accent">
          {icon}
        </div>
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      <p className="flex-1 text-sm text-muted leading-relaxed">{description}</p>
      <div className="mt-4">
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
            hasUrl
              ? 'bg-accent text-white'
              : 'border border-border text-muted'
          }`}
        >
          {badge ?? status}
        </span>
      </div>
    </div>
  )
}
```

### Step 12 — Create `src/components/HealthWidget.tsx`

Wraps the `useHealthStatus` hook and renders the status pill:

```tsx
import { useHealthStatus } from '../hooks/useHealthStatus'

export function HealthWidget() {
  const { status, lastChecked } = useHealthStatus()

  return (
    <div className="mt-8 flex items-center justify-center gap-3">
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium ${
          status === 'ok'
            ? 'border-accent/30 bg-accent-surface text-accent'
            : status === 'error'
              ? 'border-red-200 bg-red-50 text-red-600'
              : 'border-border bg-card-bg text-muted'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            status === 'ok'
              ? 'bg-accent'
              : status === 'error'
                ? 'bg-red-500'
                : 'bg-muted'
          }`}
        />
        {status === 'ok' && 'Backend terhubung'}
        {status === 'error' && 'Backend error'}
        {status === 'unknown' && 'Backend belum terhubung'}
        {lastChecked && (
          <span className="font-mono text-[11px]">
            ({new Date(lastChecked).toLocaleTimeString('id-ID')})
          </span>
        )}
      </span>
    </div>
  )
}
```

### Step 13 — Create `src/hooks/useHealthStatus.ts`

Live/stub toggle driven by `CONFIG.ENABLE_HEALTH_FETCH`:

```tsx
import { useEffect, useState } from 'react'
import { CONFIG } from '../config'

type Status = 'unknown' | 'ok' | 'error'

interface State {
  status: Status
  lastChecked?: string
}

export function useHealthStatus(): State {
  const [state, setState] = useState<State>({ status: 'unknown' })

  useEffect(() => {
    if (!CONFIG.ENABLE_HEALTH_FETCH) return

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 5000)

    fetch(CONFIG.BACKEND_HEALTH_URL, { signal: controller.signal })
      .then(async (res) => {
        if (res.status === 404 || res.status === 401) {
          setState({ status: 'unknown', lastChecked: new Date().toISOString() })
          return
        }
        const body = await res.json().catch(() => null)
        const ok = body?.ok === true
        setState({
          status: ok ? 'ok' : 'error',
          lastChecked: new Date().toISOString(),
        })
      })
      .catch(() => {
        setState({ status: 'error', lastChecked: new Date().toISOString() })
      })
      .finally(() => clearTimeout(timeout))

    return () => {
      clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  return state
}
```

### Step 14 — Typecheck + build

```bash
cd /home/jarsz/code/kopdig/kopdig-software
bun run typecheck   # tsc -b; must pass before build
bun run build       # outputs dist/
```

### Step 15 — Dev server smoke test

```bash
bun run dev
```

Open `http://localhost:5173`. Expected:
- Three cards: "Web", "Desktop", "Mobile" with titles, descriptions, icons, "Segera Hadir" badges
- Health widget: gray pill "Backend belum terhubung"
- Header: "KOPDIG: Portal Perangkat" with store icon
- No console errors

### Step 16 — Verify live health path (manual, not committed)

Edit `src/config.ts` temporarily:
```ts
ENABLE_HEALTH_FETCH: true,
BACKEND_HEALTH_URL: 'http://localhost:3000/api/health',
```

Start the backend:
```bash
cd /home/jarsz/code/kopdig/kopdig-backend
bun install
bun run dev
```

Reload `http://localhost:5173`. Widget should show emerald "Backend terhubung" with timestamp. Stop the backend. Widget should show red "Backend error".

### Step 17 — Add real URLs and ship

When URLs are available, edit `src/config.ts` to replace empty strings. Cards with non-empty URLs become active links (`cursor-pointer`, accent border on hover). Cards with empty URLs stay "Segera Hadir".

## Critical files & anchors

| File | Why |
|---|---|
| `src/config.ts` | Single edit point for all URLs and the `ENABLE_HEALTH_FETCH` feature flag |
| `src/App.tsx` | Portal layout — three ClientCards + HealthWidget + header/footer |
| `src/components/ClientCard.tsx` | Card component: URL-driven active vs. disabled state |
| `src/hooks/useHealthStatus.ts` | Live health fetch; gated by `CONFIG.ENABLE_HEALTH_FETCH` |
| `src/components/HealthWidget.tsx` | Renders the health status pill (ok/error/unknown) |
| `src/styles/index.css` | Ecosystem design tokens (emerald/slate, Geist font, focus ring) |
| `vite.config.ts` | Tailwind plugin registered here; must include `tailwindcss()` |
| `index.html` | `lang="id"`, title, Geist font preload link |

## Verification

1. `bun run typecheck` passes (no TS errors across the project).
2. `bun run build` produces a `dist/` folder with `index.html` and JS assets.
3. `bun run dev` → open `http://localhost:5173`:
   - Three visible cards: Web (kasir/dashboard), Desktop (POS terminal), Mobile (monitoring)
   - All three show "Segera Hadir" badge (URLs are empty)
   - No icons mis-rendered; all cards have equal height
   - Health widget shows gray "Backend belum terhubung"
   - No console errors
4. Set `ENABLE_HEALTH_FETCH: true` in config and `BACKEND_HEALTH_URL` to a live backend URL. The widget shows a state change after ~1s:
   - Backend running → emerald dot + "Backend terhubung" + timestamp
   - Backend down / 404 / wrong URL → red dot + "Backend error"
5. Set one URL to a real value (e.g., `WEB_URL: 'https://koperasi.example.com'`). The Web card becomes clickable (accent border, pointer cursor). Clicking opens the URL in a new tab. The other two remain "Segera Hadir".
6. Keyboard: Tab → focus enters the first active card (if URL set), Enter opens it. Tab → focus skips disabled cards (tabIndex=-1).
7. Deploy test: `bun run build` then `bun run preview` — same visual output as dev, no 404s on assets.

## Assumptions & contingencies

- **Template versions accepted as-is.** The scaffold yields `typescript ~6.0.2`, `vite ^8.3.0`, `@vitejs/plugin-react ^6.1.1` — newer than the ecosystem siblings (TS 5.9.3, Vite 7, plugin-react 5). This is intentional: a new project gets the latest stable; no need to pin to sibling versions. If the team later standardizes on a single TS/Vite version across repos, pinning can be done in a follow-up.
- **Oxlint stays; no ESLint added.** The template's `.oxlintrc.json` ships with `react/rules-of-hooks` and `react/only-export-components`. These cover the critical React rules. ESLint is omitted to avoid adding deps — the ecosystem's `kopdig-desktop` uses ESLint, but `kopdig-web` uses oxlint+eslint; this repo is simpler and oxlint-only is sufficient for an MVP portal. ESLint can be added later.
- **Tailwind v4.3.3 matches ecosystem.** The sibling repos (kopdig-web, kopdig-desktop) both use `tailwindcss ^4.3.3`. The template's default does not include Tailwind; adding it explicitly pins the version to match.
- **No Tailwind Play CDN.** Tailwind is built at compile time via `@tailwindcss/vite` — produces a compact CSS file in `dist/`. No runtime parsing.
- **Backend health endpoint is `GET /api/health`** (verified in `kopdig-backend/src/index.ts` line 42). Returns `{ ok: true, time: ISO string }`. The hook reads `body?.ok === true`. If the backend shape changes, the hook still works (any truthy `ok` is accepted). If the backend is not CORS-enabled or on a different origin, the fetch fails and the widget shows "error" — the widget degrades gracefully, which is acceptable.
- **`public/favicon.svg` retained.** The template's favicon is harmless and free. Can be replaced later with a custom KOPDIG icon.
- **Repository `.git/` and `.serena/` are preserved.** The temp-dir scaffold copies only generated template files; existing repo content is not touched. The old plan file `KOPDIG_DEVICE_HUB_PLAN.md` remains in place until the implementer deletes it.
- **No device detection.** The user asked for "seamless" experience across audiences. Auto-detecting device and hiding non-matching cards would be confusing ("why is Desktop hidden on my phone?"). Keeping all three cards visible is the simplest and clearest UX. Device-specific routing can be added later.
- **No build optimizations beyond `tsc -b && vite build`.** The template's build config is sufficient for a single-page app. Code splitting, lazy loading, and prefetching are not needed for three cards + a health widget.
