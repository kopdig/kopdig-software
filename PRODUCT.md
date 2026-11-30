# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React 19 + TypeScript + Tailwind CSS 4.3.3.

- Motion: `motion` for Magic UI components and card entrances, `gsap` for hero headline reveal, `lenis` for smooth scrolling.
- 3D ambient visual: `three` 0.170.0 for the wireframe mesh.
- UI components: Magic UI / shadcn CLI-generated components under `src/components/ui/`, including `MagicCard`, `BlurFade`, `ShineBorder`, `AnimatedShinyText`, `AnimatedGridPattern`, and `NoiseTexture`.
- Icons: `lucide-react`.

## Users

- Kasir (tellers/cashiers) who use the POS desktop app daily for transactions and reporting.
- Admin/kasir senior who oversee branch operations and need quick access to all KOPDIG clients.
- Pemilik/pengelola (owners/managers) who monitor transactions and stock from mobile devices.
- Cooperative members in different roles who need one entry point to launch the appropriate KOPDIG application.

## Product Purpose

Provides a unified portal where cooperative members can discover and launch the three KOPDIG client applications (Web, Desktop, Mobile) and check backend health from one URL. Success means users can quickly start the correct client for their role and see whether the backend responds.

## Positioning

Single entry point to all KOPDIG clients: one URL where members can find and launch the right KOPDIG app, with a backend health widget for system availability.

## Operating Context

Used in branch offices, at home, or on the go via desktop or mobile browsers. Web and mobile clients require internet connectivity to launch; the desktop client can operate offline-first after initial download. The health widget probes `/api/health` on the same origin when enabled; manual retry remains available when automatic health fetching is disabled. Interaction supports mouse, touch, and keyboard, with Indonesian language and timestamps.

## Capabilities and Constraints

- Presents three clients: Web (management dashboard, online POS kasir, reports), Desktop (offline-first cashier terminal), and Mobile (transaction and stock monitoring).
- Shows a role chip for each client: Web / Manajemen & kasir, Desktop / Terminal kasir, Mobile / Pemilik & admin. Emerald dot indicates configured URL; muted dot indicates unconfigured URL.
- Each client card shows title, description, icon, keyboard keycap, and action label. Configured clients use native links opened in a new tab: Web "Buka", Desktop "Unduh Penginstal", Mobile "Pasang". Empty URLs show "Belum Dikonfigurasi" in a non-interactive card.
- Cards use MagicCard cursor spotlight and staggered BlurFade entrance effects. Active cards lift with emerald-tinted shadows on hover; cards are flat at rest.
- Background includes a Three.js wireframe mesh, animated grid, glow orbs, and noise texture. Motion and graphics respect reduced-motion preferences.
- Health widget shows loading, auto-fetch-disabled, ok, error, or unknown status. It includes a timestamp after a probe, a manual retry button, and state-specific guidance. A 404 or 401 response is treated as inconclusive/unknown rather than a backend outage.
- Keyboard access: Tab reaches configured client links and health retry; Enter activates focused links. Bare keys `1`/`2`/`3` launch clients; `R` retries the health probe. Header toggle turns shortcuts off. Shortcuts ignore modified keys, repeated keydowns, and input/editable targets.
- Screen-reader support includes a polite live region for keyboard launch announcements and live health status.
- Responsive layout: single column on narrow screens, three-column grid at `md` (768px) and wider.
- Build scripts: `bun run typecheck` and `bun run build`; output goes to `dist/` for preview.
- Build-reported bundle size: JavaScript approximately 964.26 kB raw / 281.24 kB gzip; CSS approximately 36.51 kB raw / 7.77 kB gzip. Three.js remains in the bundle for the ambient mesh; no code splitting or lazy loading is configured.
- Product constraints: emerald `#059669` accent, slate `#0f172a` foreground, Geist Sans, light-first design with no dark mode in MVP scope; Indonesian (`lang="id"`) and `id-ID` timestamps.

## Brand Commitments

- Name: KOPDIG.
- Visual identity: emerald accent (`#059669`), slate foreground (`#0f172a`), Geist Sans font family, flat surfaces at rest, emerald-tinted interactive lift shadows, and restrained ambient graphics. Light-first with no dark mode in MVP scope.
- No conflicting visual motifs (e.g., no emblems tied to militarism, supremacy, or hate movements).

## Evidence on Hand

- `KOPDIG_DEVICE_HUB_PLAN.md` - step-by-step implementation plan for this portal.
- Existing KOPDIG repositories: `kopdig-web`, `kopdig-desktop`, `kopdig-mobile`, `kopdig-backend` (shared design tokens and backend contract).
- Shipped implementation: `src/App.tsx`, `src/components/ClientCard.tsx`, `src/components/HealthWidget.tsx`, `src/components/HeroMesh.tsx`, `src/index.css`.

## Product Principles

1. Unified access: one URL launches any KOPDIG client, reducing friction for users across roles.
2. Health awareness: backend status and manual retry are visible for quick triage.
3. Role-inclusive design: serves kasir, admin, and pemilik with clear, relevant entry points.
4. Visual consistency: retains KOPDIG emerald and slate identity while adding a restrained ambient visual layer.
5. Progressive enhancement: client information and health state remain readable; motion enhances interaction without replacing core content.

## Accessibility & Inclusion

- Keyboard operable: active client links and health retry are reachable by Tab; links activate with Enter. Unconfigured cards are non-interactive.
- Shortcuts `1`/`2`/`3` and `R` can be disabled with the header toggle; they ignore modified keys and text-entry targets.
- Language: Indonesian (`lang="id"`), timestamps use `id-ID` locale.
- Focus rings remain visible; active links are native anchors and disabled clients are not exposed as links.
- Screen-reader live region announces accelerator actions; health status uses `role="status"` and `aria-live="polite"`.
- `prefers-reduced-motion` skips GSAP reveal, Lenis smooth scrolling, HeroMesh, animated grid, and noise; CSS removes spatial transitions and transforms. Health loading heartbeat remains slow and opacity-led.
