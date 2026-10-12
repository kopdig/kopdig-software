# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React 19 + TypeScript + Tailwind CSS 4.3.3

## Users

- Kasir (tellers/cashiers) who use the POS desktop app daily for transactions and reporting.
- Admin/kasir senior who oversee branch operations and need quick access to all KOPDIG clients.
- Pemilik/pengelola (owners/managers) who monitor transactions and stock from mobile devices.
- All cooperative members in different roles who need a single entry point to launch the appropriate KOPDIG application.

## Product Purpose

Provides a unified portal where any cooperative member can discover, launch, and monitor the health of the three KOPDIG client applications (Web, Desktop, Mobile) from a single URL. Success means users can quickly start the correct client for their role and see at a glance whether the backend is operational.

## Positioning

Single entry point to all KOPDIG clients: one URL where any member can find and launch the right KOPDIG app, accompanied by a backend health widget that reflects system availability.

## Operating Context

Used in branch offices, at home, or on the go via desktop or mobile browsers. Requires internet connectivity to launch web and mobile clients; the desktop client can operate offline-first after initial download. The health widget polls the backend endpoint `/api/health` on the same origin to display connection status. Interaction occurs via mouse, touch, or keyboard, with Indonesian language and timestamps.

## Capabilities and Constraints

- Displays three cards: Web (admin/POS dashboard & laporan), Desktop (offline-first kasir), Mobile (transaction & stock monitoring).
- Each card shows title, description, icon, and a badge: "Siap" if a URL is configured (clickable, opens in new tab) or "Segera Hadir" if URL is empty (disabled, styled accordingly).
- Health widget renders a pill with status: "Backend terhubung" (ok) with timestamp, "Backend error" (error), or "Backend belum terhubung" (unknown).
- Keyboard navigation: Tab focuses active cards (URL set), Enter opens the link; disabled cards are skipped (tabIndex=-1).
- Responsive layout: single column on narrow screens, three-column grid on sm and up.
- Builds with `bun run typecheck` and `bun run build`; outputs to `dist/` for preview.
- Constraints preserved from KOPDIG ecosystem:
  - Design tokens: emerald `#059669` accent, slate `#0f172a` foreground, Geist Sans font, flat surfaces, no shadows, light-first with no dark mode in MVP scope.
  - Same-origin backend health check (`/api/health`).
  - Indonesian language (`lang="id"`), timestamps formatted in `id-ID` locale.
  - Minimal dependencies: no code splitting, lazy loading, or extra build optimizations beyond `tsc -b && vite build`.

## Brand Commitments

- Name: KOPDIG.
- Visual identity: emerald accent (`#059669`), slate foreground (`#0f172a`), Geist Sans font family, flat and shadowless surfaces, light-first with no dark mode in MVP scope.
- No conflicting visual motifs (e.g., no emblems tied to militarism, supremacy, or hate movements).

## Evidence on Hand

- `KOPDIG_DEVICE_HUB_PLAN.md` - step-by-step implementation plan for this portal.
- Existing KOPDIG repositories: `kopdig-web`, `kopdig-desktop`, `kopdig-mobile`, `kopdig-backend` (shared design tokens and backend contract).

## Product Principles

1. Unified access: one URL launches any KOPDIG client, reducing friction for users of all roles.
2. Health awareness: real-time backend status is visible at all times, enabling quick triage.
3. Role-inclusive design: serves kasir, admin, and pemilik with clear, relevant entry points.
4. Visual consistency: inherits the KOPDIG design system to feel native to the ecosystem.
5. Progressive enhancement: core information (cards, health status) is readable; interaction enhances experience without breaking basic usability.

## Accessibility & Inclusion

- Keyboard operable: all interactive elements reachable and activable via Tab/Enter; disabled cards are skipped.
- Language: Indonesian (`lang="id"`), date/time strings use `id-ID` locale.
- Visual contrast: emerald accent on slate background meets WCAG AA for text and UI components.
- Focus rings: visible `outline-2` around focused elements using the accent color.
- ARIA roles: active cards receive `role="link"`; disabled cards have `aria-disabled=true`.
