# Design System: KOPDIG Device Hub

## Overview

### Creative North Star: "The Cooperative Terminal: Entrance"

A trust-first launch gateway for cooperative members. One page, three doors: Web, Desktop, Mobile. The interface recedes so the action (launching the right client) speaks clearly. Think a well-organized branch office terminal: clean surfaces, generous spacing, information dense but legible. Every element earns its place.

**Atmosphere:** calm confidence with ambient depth. Emerald green signals action and availability. Cool slate tones provide structure. White cards sit on a light field over a wireframe mesh, animated grid, glow orbs, and noise texture. The interface stays flat at rest; active cards lift with emerald-tinted shadows.

**Key Characteristics:**

- Light ground, dark text: maximum legibility for prolonged use across roles
- Emerald accent for actions and ready states; conventional red only for health errors
- Tonal layering from a restrained slate palette: whites, slate grays, one accent hue
- Ambient Three.js wireframe mesh, animated grid, glow orbs, noise texture
- Keyboard-navigable: Tab/Enter, plus shortcuts 1/2/3 for clients and R for health retry
- Single-column on mobile, three-column grid from 768px
- Non-interactive role chips above the three client cards

## Dials

| Dial             | Value | Rationale |
| ---------------- | ----- | --------- |
| DESIGN_VARIANCE  | 4     | Symmetric three-client grid; familiar hierarchy with ambient visual character. |
| MOTION_INTENSITY | 3     | GSAP headline reveal, Lenis scrolling, card entrance/lift, background animation; reduced-motion support throughout. |
| VISUAL_DENSITY   | 5     | Header, hero, role chips, cards, health band, footer. |

## Colors

**The One-Green Rule.** Emerald (`#059669`) is the only accent for actions, focus, branding, and ready state. Conventional red is reserved for health errors.

### Neutral Palette (Cool Slate)

| Role              | Token                | Hex       | Usage |
| ----------------- | -------------------- | --------- | ----- |
| Main / Background | `--color-background` | `#f8fafc` | Page field |
| Surface / Card    | `--color-card-bg`    | `#ffffff` | Cards and health band |
| Foreground / Text | `--color-foreground` | `#0f172a` | Headlines, body text, labels |
| Secondary Text    | `--color-secondary`  | `#475569` | Descriptions, helper text |
| Muted             | `--color-muted`      | `#94a3b8` | Non-text disabled indicators |
| Border            | `--color-border`     | `#e2e8f0` | Card borders, dividers |

### Accent Palette (Emerald)

| Role           | Token                    | Hex       | Usage |
| -------------- | ------------------------ | --------- | ----- |
| Primary Action | `--color-accent`         | `#059669` | Brand icon, focus, status indicators |
| Primary Hover  | `--color-accent-hover`   | `#047857` | Interactive hover states |
| Accent Strong  | `--color-accent-strong`  | `#047857` | AA-safe text and filled badges |
| Accent Surface | `--color-accent-surface` | `#ecfdf5` | Ok status, unconfigured icon surface |

### Error

| Role             | Hex       | Usage |
| ---------------- | --------- | ----- |
| Error background | `#fef2f2` | Health error state |
| Error border     | `#fecaca` | Health error border |
| Error text       | `#b91c1c` | Health error text |
| Error dot        | `#ef4444` | Health error indicator |

**The Tonal-Grade Rule.** Structural elements use the slate scale. Emerald remains the only brand accent; red is reserved for errors.

## Typography

**Display Font:** Geist Sans (`var(--font-sans), system-ui, sans-serif`)
**Label/Mono Font:** System monospace stack for health timestamps and keyboard keycaps.

| Scale    | Size                                      | Weight | Usage |
| -------- | ----------------------------------------- | ------ | ----- |
| Display  | `clamp(1.85rem, 5vw, 3rem)`              | 700    | Hero headline |
| Headline | `1.5rem`                                  | 600    | Client card titles |
| Body     | `0.875rem`                                | 400    | Card descriptions, health guidance |
| Label    | `0.75rem`                                  | 500    | Badges, footer, health status |
| Mono     | `0.75rem`, tabular figures                | 400    | Health timestamp and keyboard keys |

## Layout

Centered `max-w-5xl` (1024px) container. Page uses `px-6 py-8`, widening to `sm:px-10 sm:py-12` and `lg:py-14`. Header and hero are left-aligned. Three equal-height cards use one column below 768px and three columns at `md`. Role chips wrap above the grid. Health status sits in a full-width band below the cards; footer closes the page.

## Elevation & Depth

**Flat at rest, emerald-tinted lift on active cards.** Active card hover applies `translateY(-3px)` with two shadow tiers: `--shadow-depth-hover` (`0 14px 30px -10px rgba(5, 150, 105, 0.22)`) and `--shadow-depth-lift` (`0 20px 40px -15px rgba(15, 23, 42, 0.10)`). Inactive cards remain flat. The health band uses a subtle `shadow-sm`.

**Emerald-Lift Rule:** Shadows mark interaction, not static elevation. Active card shadows carry an emerald tint; avoid generic gray shadows for interactive lift.

## Shapes and Motion

- Cards: `--radius-card` = 18px
- Icon badges: `--radius-chip` = 10px
- Health status and role chips: full pill radius
- Active card hover: border tint and 3px lift; cursor-following MagicCard spotlight
- Card entrance: staggered BlurFade upward entrance
- Hero: GSAP letter reveal
- Smooth scrolling: Lenis
- Header brand icon: animated ShineBorder; brand label uses AnimatedShinyText

### Ambient Background

- `HeroMesh`: Three.js wireframe icosahedron, ambient slow rotation, decorative and non-interactive
- `AnimatedGridPattern`: animated emerald grid pattern
- Two CSS glow orbs, one with gentle float animation
- `NoiseTexture`: subtle SVG `feTurbulence` texture
- All layers are decorative, pointer-inert, and hidden from assistive technology. Reduced-motion users do not get the mesh, grid, noise, or animated effects; the background field and static orbs remain.

## Components

### Header

Emerald 40×40px store icon with animated ShineBorder; "KOPDIG" brand label with subtle shimmer; "Portal Perangkat" subtitle. Desktop/tablet header includes a shortcut toggle (`aria-pressed`) with keycaps `1`, `2`, `3`, `R`. No navigation.

### Role Chips

Three non-interactive pills identify client and audience: Web / Manajemen & kasir, Desktop / Terminal kasir, Mobile / Pemilik & admin. Emerald dot indicates configured URL; muted dot indicates unavailable URL.

### ClientCard

Each card is wrapped in MagicCard cursor spotlight and BlurFade entrance animation. Active clients render as native `<a target="_blank" rel="noopener noreferrer">`, with title, icon, keycap, description, and action label ("Buka", "Unduh Penginstal", or "Pasang"). Empty URLs render as static non-interactive `<div>` with "Belum Dikonfigurasi"; no fake link or tab stop. Active cards lift and cast emerald-tinted shadows on hover. Keyboard accelerators announce actions in a polite screen-reader live region.

### HealthWidget

Displayed within a bordered health band. Provides status pill, optional `id-ID` mono timestamp, retry button, and state-specific guidance.

- **Loading:** "Memeriksa backend...", disabled retry button, spinning glyph, heartbeat dot.
- **Auto-fetch disabled:** "Pemeriksaan backend nonaktif" until a manual probe occurs.
- **Ok:** "Backend terhubung", timestamp, emerald status styling, "Sistem siap melayani transaksi." reassurance.
- **Error:** "Backend tidak merespons", timestamp, red styling, connection guidance.
- **Unknown:** "Status backend belum diketahui", timestamp, endpoint/authorization guidance for responses such as 404 or 401.
- Retry button has accessible name "Periksa ulang status backend" and `aria-keyshortcuts="r"`.

### Footer

Centered copyright line, current year, KOPDIG Hub Portal, emerald dot, subtle emerald hairline border. No navigation or build-version labels.

## Accessibility

- Root document uses `lang="id"`; visible product text is Indonesian.
- Active cards are native links; unconfigured cards are static non-interactive elements.
- Keyboard users can tab to active links and retry button. Shortcuts `1`/`2`/`3` launch clients; `R` retries health. Header toggle disables shortcuts; shortcuts ignore modified keys, repeated keydowns, and text-entry targets.
- Polite live region announces client launches and unconfigured clients. Health status uses `role="status"` and `aria-live="polite"`.
- Visible focus outline: 2px emerald, 3px offset.
- Reduced motion is respected via `useReducedMotion`, CSS reduced-motion rules, and reduced-motion checks in Lenis and HeroMesh. GSAP reveal, mesh, grid animation, and noise texture are skipped; card/control transforms are removed. Health loading heartbeat remains slow and opacity-led to indicate an in-flight request.
- Use `--color-accent-strong` (`#047857`) for text and filled badges; `#059669` is reserved for non-text accents and focus.

## Build and Bundle

Production build reported JavaScript at approximately 964.26 kB raw / 281.24 kB gzip, and CSS at approximately 36.51 kB raw / 7.77 kB gzip. Three.js remains in the bundle for the ambient wireframe mesh. No code splitting or lazy loading is configured.
