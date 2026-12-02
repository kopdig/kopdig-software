# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4, with shadcn/ui plumbing (`components.json`, the `@/` path alias, `src/lib/utils.ts`). Bun runs the scripts. Visual libraries are not a product commitment; the redesign decides what the UI needs.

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

Used in branch offices, at home, or on the go via desktop or mobile browsers. Web and mobile clients require internet connectivity to launch; the desktop client is offline-first after its initial download. The repo does not say how Desktop behaves when only the backend is down while the internet is up, so the UI must not promise that a cashier can keep selling.

The health check calls `/api/health` on the same origin once when the page loads (only if automatic fetching is enabled) and again on manual retry (button or `R`). There is no polling interval. A probe times out after 5 seconds. A 404 or 401 answer is treated as inconclusive, not as an outage. A result older than five minutes is shown as stale ("Sudah lama"). The page re-renders that age every minute from the local clock and never contacts the backend to do so.

`src/config.ts` is the single edit point for the three client URLs and the health flag. At the time of the redesign all three URLs are empty and automatic health fetching is off, so the page as shipped shows no launchable client. Every state has to read well to a kasir, not only to a developer.

Interaction supports mouse, touch, and keyboard, in Indonesian, with `id-ID` times.

## Capabilities and Constraints

- Presents three clients, each paired with the role it serves: Web (management dashboard, online POS kasir, reports) for Manajemen & kasir, Desktop (offline-first cashier terminal) for Terminal kasir, Mobile (transaction and stock monitoring) for Pemilik & admin.
- A configured client is a native link that opens in a new tab. Action labels: Web "Buka", Desktop "Unduh Penginstal", Mobile "Pasang". A client with an empty URL is not interactive and is never exposed as a link or tab stop.
- Health states: checking ("Memeriksa"), never checked ("Belum diperiksa"), stale ("Sudah lama"), ok ("Merespons"), error ("Tidak merespons"), inconclusive ("Belum pasti"). Each state has its word, icon and guidance. After a probe the memo shows the check time and a manual retry control.
- Keyboard: Tab reaches configured client links and the health retry control; Enter activates a focused link. Bare keys `1`/`2`/`3` launch clients and `R` retries the health probe. A shortcut switch in the hero turns the shortcuts off. Shortcuts ignore modified keys, repeated keydowns, and input or editable targets.
- Screen readers: a polite live region announces launches. The state word of the status memo is a polite live region; the minutes are not, so they do not re-announce.
- Layout must work from 360 to 1920 px wide without horizontal scroll.
- Language: Indonesian (`lang="id"`), `id-ID` times. No em dashes or en dashes in visible text; use periods, commas, or colons.
- Light only. No dark theme in MVP scope.
- Scripts: `bun run typecheck`, `bun run lint`, `bun run build`; the build writes to `.next/` and `bun run start` serves it. The home page is prerendered, so it reads without JavaScript.

## Brand Commitments

- Name: KOPDIG.
- One fixed brand element: the emerald hue of the KOPDIG family. Reference value `#059669`, which is `oklch(0.596 0.127 163)`. The owner chose this on the redesign branch (redesign/v2, step 1).
- Open to the redesign: neutrals, type pairing, layout, shape language, elevation, and motion. The earlier slate `#0f172a` foreground, Geist Sans, and "no shadows" rules are no longer binding on the hub.
- No conflicting visual motifs (e.g., no emblems tied to militarism, supremacy, or hate movements).

## Evidence on Hand

- Existing KOPDIG repositories: `kopdig-web`, `kopdig-desktop`, `kopdig-mobile`, `kopdig-backend` (backend contract and the family design tokens).
- The pre-redesign DESIGN.md (commit `b91049f`) records that kopdig-web's live CSS is warm stone (`#fafaf9` ground, `#1c1917` text, accent `#92400e`), while its design records say slate and emerald. The hub keeps only the emerald hue.

## Product Principles

1. Unified access: one URL launches any KOPDIG client, reducing friction for users across roles.
2. Health awareness: backend status and manual retry are visible for quick triage.
3. Role-inclusive design: serves kasir, admin, and pemilik with clear, relevant entry points.
4. Family resemblance: the emerald hue ties the hub to the three clients; the rest of the look is the hub's own.
5. Progressive enhancement: client information and health state remain readable; motion enhances state changes without replacing core content.

## Accessibility & Inclusion

- Target WCAG 2.2 AA: 4.5:1 for text, 3:1 for large text and interface parts.
- Keyboard operable end to end, with a visible focus ring. Tap targets are at least 44 px. On touch-primary devices the key chips and the key hint are hidden; the shortcut switch stays so shortcuts can be turned off (WCAG 2.1.4).
- Status is conveyed by icon and text, never by color alone. Status changes are announced with `aria-live="polite"`.
- Landmarks and ordered headings. Unconfigured clients are not exposed as links.
- Language: Indonesian (`lang="id"`), times in the `id-ID` locale.
- `prefers-reduced-motion` removes non-essential motion; every status change stays perceivable without animation.
