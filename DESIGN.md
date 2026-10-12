# Design System: KOPDIG Device Hub

## Overview

### Creative North Star: "The Cooperative Terminal: Entrance"

A trust-first launch gateway for cooperative members. One page, three doors: Web, Desktop, Mobile. The interface recedes so the action (launching the right client) speaks clearly. Think a well-organized branch office terminal: clean surfaces, generous spacing, information dense but legible. Every element earns its place; nothing decorative for decoration's sake.

**Atmosphere:** calm confidence. Emerald green signals action and availability. Cool slate tones provide structure. White cards float on a light field. The interface is an honest signpost, not a spectacle.

**Key Characteristics:**

- Light ground, dark text: maximum legibility for prolonged use across roles
- Emerald accent for ready state; warm/amber not used on this surface
- Tonal layering from a restrained slate palette: whites, slate grays, one accent hue
- Typography as hierarchy: clear weight and size, no decorative treatments
- Keyboard-navigable: Tab/Enter works without a mouse
- Single-column on mobile, three-column grid on desktop

## Dials

| Dial             | Value | Rationale                                                                                          |
| ---------------- | ----- | -------------------------------------------------------------------------------------------------- |
| DESIGN_VARIANCE  | 4     | Symmetric 3-col grid, predictable layout. Trust-first audience needs familiarity, not surprise.    |
| MOTION_INTENSITY | 2     | Static. No animations required. Focus rings only. Reduced-motion respected by default.             |
| VISUAL_DENSITY   | 5     | Standard information density: card grid + header + health widget + footer. Not sparse, not packed. |

## Colors

**The One-Green Rule.** Emerald (`#059669`) is the only accent. It appears on: primary CTAs, focus rings, the "Siap" badge, the health-widget indicator dot, and the header brand icon. Its scarcity is the point. When the user sees emerald, they know something is ready and actionable.

### Neutral Palette (Cool Slate)

| Role              | Token                | Hex       | Usage                                                 |
| ----------------- | -------------------- | --------- | ----------------------------------------------------- |
| Main / Background | `--color-background` | `#f8fafc` | Page field                                            |
| Surface / Card    | `--color-card-bg`    | `#ffffff` | Card backgrounds, elevated surfaces                   |
| Foreground / Text | `--color-foreground` | `#0f172a` | Headlines, body text, labels                          |
| Secondary Text    | `--color-secondary`  | `#475569` | Descriptions, helper text                             |
| Muted             | `--color-muted`      | `#94a3b8` | Disabled state text, placeholders, empty descriptions |
| Border            | `--color-border`     | `#e2e8f0` | Card borders, dividers, input borders                 |

### Accent Palette (Emerald)

| Role           | Token                    | Hex       | Usage                                         |
| -------------- | ------------------------ | --------- | --------------------------------------------- |
| Primary Action | `--color-accent`         | `#059669` | Active badges, brand icon, focus rings        |
| Primary Hover  | `--color-accent-hover`   | `#047857` | Hover state for primary elements              |
| Accent Surface | `--color-accent-surface` | `#ecfdf5` | Icon badge background, health widget ok state |

### Error / Warning

| Role             | Hex       | Usage                         |
| ---------------- | --------- | ----------------------------- |
| Error background | `#fef2f2` | Health widget error state     |
| Error border     | `#fecaca` | Health widget error border    |
| Error text       | `#dc2626` | Health widget error text      |
| Error dot        | `#ef4444` | Health widget error indicator |

### Named Rules

**The Tonal-Grade Rule.** Every interactive, informational, and structural element falls on the neutral gradient between `#f8fafc` (page background) and `#0f172a` (text). Emerald is the only departure from the slate scale. No warm neutrals (amber, stone-warm) on this surface. The hub is color-neutral to match the operational tone.

**The Emerald-Only Rule.** Emerald is the only accent color. Do not introduce secondary accent colors (blue, purple, orange) as alternatives for status or decoration. The health widget uses red-500 for the error state only; that is a conventional error color, not a new accent.

## Typography

**Display Font:** Geist Sans (`var(--font-sans), system-ui, sans-serif`)
**Label/Mono Font:** System monospace stack (`ui-monospace, Cascadia Code, Fira Code`) for timestamps in the health widget

**Character:** Clean and utilitarian. The typeface is a workhorse, not a personality. Hierarchy lives entirely in size, weight, and tracking, with no decorative type treatments.

### Hierarchy

| Scale    | Size                           | Weight | Line-height | Usage                                    |
| -------- | ------------------------------ | ------ | ----------- | ---------------------------------------- |
| Display  | `clamp(1.75rem, 4vw, 2.25rem)` | 700    | 1.1         | Page headline ("Koperasi Digital")       |
| Headline | `1.125rem`                     | 600    | 1.4         | Card titles (Web, Desktop, Mobile)       |
| Body     | `0.875rem`                     | 400    | 1.6         | Card descriptions, help text             |
| Label    | `0.75rem`                      | 500    | 1.4         | Eyebrow label, badge text, footer text   |
| Mono     | `0.75rem`                      | 400    | 1.5         | Health widget timestamp (`id-ID` locale) |

### Named Rules

**The Mono-Timestamp Rule.** All time strings in the health widget render in the mono font family. Timestamps are numeric-adjacent data, not decorative copy. The mono face communicates "read this precisely."

## Layout

**Desktop-first, measured for 1024px+.** Tablet responsive at 768px+. Max-width container: `max-w-4xl` (896px) centered with side gutters. On mobile: full width with `px-4` padding.

**Vertical rhythm:** Section padding follows the standard scale: hero/header `py-10`, card grid `mt-10`, health widget `mt-8`, footer `mt-12 pt-4`. Consistent 8px increments throughout.

**Grid:** Three-card grid (`grid-cols-1 sm:grid-cols-3 gap-6`). Cards have equal height via flexbox (`flex flex-col`). On narrow screens (<640px): single column, full width.

**Alignment:** Left-aligned content block. No centered hero text. No split-header pattern. Clean vertical stack: header, headline, subtext, cards, health widget, footer.

## Elevation & Depth

**Flat by default.** Cards sit on white (`#ffffff`) against the light slate field (`#f8fafc`). Separation is conveyed through 1px borders (`border border-border`), not shadows. No box-shadows anywhere on this surface.

If elevation is needed in a future state (dropdown menu, modal), use a 70% opacity black backdrop, the same convention as kopdig-web.

### Named Rules

**The No-Shadow Rule.** Shadows do not exist in this system. Border and background contrast are the only elevation signals. A card is "elevated" because it is white on a gray field, not because it casts a shadow.

## Shapes

**Utility-round, not decorative.**

- Card containers: `rounded-lg` (10px radius)
- Icon badge inside cards: `rounded-sm` (6px radius)
- Status pill (health widget): `rounded-full` (pill shape, semantic status indicator)
- Active card hover border: subtle accent tint, not a shape change

No pill-shaped buttons on this surface. Badges are the only pill elements.

### Named Rules

**The Soft-Square Rule.** Rounded rectangles for containers and badges. Pill shapes reserved exclusively for semantic status indicators (health widget, "Siap" / "Segera Hadir" card badges). No decorative rounding.

## Components

### Header (Brand Strip)

```
[ Emerald square icon (rounded-lg, 40x40px) ]  KOPDIG   Portal Perangkat
          |                                    |           |
     Store icon fill-white                Brand label   Subtitle
              |                           text-xs bold     text-sm semibold
              |                        tracking-widest    text-foreground
              |                           text-accent
         bg-accent
```

- Icon: 40x40px square, rounded-lg, emerald fill, white store icon
- Brand label: "KOPDIG" at text-xs, font-bold, tracking-widest uppercase, emerald color
- Subtitle: "Portal Perangkat" at text-sm, font-semibold, slate foreground
- Layout: flex row, items-center, gap-3
- No navigation. No hamburger. Pure brand strip.

### ClientCard

```
+-------------------------------------+
|  [Icon]  Web                        |
|  -------                             |
|  Dashboard admin, POS kasir,        |
|  dan laporan. Jalankan di browser.  |
|                                     |
|  [Siap] / [Segera Hadir]            |
+-------------------------------------+
```

**Structure:**

- Top: icon badge (44x44px, rounded-sm, accent-surface fill, accent stroke icon) + title (text-lg, font-semibold, left-aligned)
- Middle: description paragraph (text-sm, text-muted, leading-relaxed, flex-1)
- Bottom: status badge (pill, px-3 py-1, text-xs, font-medium)

**States:**

- **Active** (URL set): `cursor-pointer`, hover border becomes accent/20 then accent on hover, `role="link"`, `tabIndex=0`, Enter key opens URL
- **Disabled** (URL empty): `opacity-60`, `tabIndex=-1`, `aria-disabled=true`, no hover effect

**Spacing:** padding-lg (24px), gap between icon+title is sm (8px), gap between description and badge is mt-4 (16px)

### HealthWidget

```
* Backend terhubung (14:23:05)
* Backend error
* Backend belum terhubung
```

**Structure:** centered pill (px-4 py-2, text-xs, font-medium, rounded-full) with colored dot indicator (h-2 w-2 rounded-full) + status text + optional timestamp in mono font.

**States:**

- **Ok** (backend reachable): accent border (30% opacity), accent-surface background, accent text, solid accent dot
- **Error** (backend unreachable): red-200 border, red-50 background, red-600 text, red-500 dot
- **Unknown** (health fetch disabled): border-border, card-bg background, muted text, muted dot

**Timestamp:** displayed as `(HH:MM:SS)` in mono font, formatted via `toLocaleTimeString('id-ID')`.

### Footer

```
(c) 2026 KOPDIG. Hub Portal
```

- Centered, text-xs, text-muted
- Top border at border-color
- Padding: pt-4
- No navigation links, no brand slogans, no locale strips, no build-version stamps

## Page Structure (Visual Map)

```
+--------------------------------------------------------------+
|  [* KOPDIG   Portal Perangkat]                               |  <- Header brand strip
+--------------------------------------------------------------+
|                                                              |
|  Koperasi Digital                                            |  <- H1 display
|  Satu portal untuk semua perangkat KOPDIG...                 |  <- Subtext (<=20 words)
|                                                              |
+------------------------+-------------------------------------+
|  +------------------+  |  +------------------+  +--------+  |
|  | [I] Web          |  |  | [I] Desktop      |  | [I] M  |  |
|  |                  |  |  |                  |  |obile   |  |
|  | Desc...          |  |  | Desc...          |  | Desc.. |  |
|  | [Siap]           |  |  | [Segera Hadir]   |  |[Seger..|  |
|  +------------------+  |  +------------------+  +--------+  |
+------------------------+-------------------------------------+
|                                                              |
|           * Backend terhubung (14:23:05)                     |  <- HealthWidget
|                                                              |
+--------------------------------------------------------------+
|  (c) 2026 KOPDIG. Hub Portal                                 |  <- Footer
+--------------------------------------------------------------+
```

## Do's and Don'ts

### Do

- **Do** keep the layout symmetric and predictable. Three equal cards, left-aligned text block, centered health widget.
- **Do** use emerald exclusively for active/ready state signals (brand icon, focus ring, "Siap" badge, health ok).
- **Do** render timestamps in the mono font family (health widget).
- **Do** make all interactive elements keyboard-accessible (Tab to focus cards, Enter to activate).
- **Do** disable cards with empty URLs; do not show a broken link or a link that does nothing.
- **Do** keep the health widget below the card grid, not inside the headline text block.
- **Do** respect `prefers-reduced-motion` by not adding any animation (MOTION_INTENSITY=2).

### Don't

- **Don't** add decorative shadows to cards or icons. Elevation is border + background contrast only.
- **Don't** use dark mode on this surface. The ecosystem is light-first (kopdig-web has no dark mode in MVP scope).
- **Don't** use three-column equal cards as decorative filler. This grid serves the content (three clients), not a filler layout device.
- **Don't** add a navigation bar. This is a single-purpose entry page, not a full site.
- **Don't** add scroll cues ("Scroll to explore"), version labels in the hero, or decorative text strips.
- **Don't** use generic stock imagery or placeholder photos. No images are needed on this surface.
- **Don't** use the warm (`#92400e`) token on this surface. The hub is cool-slate; the warm accent lives in the web POS dashboard.
- **Don't** use em-dashes or en-dashes anywhere in visible text. Use periods, commas, or colons.

## Cross-Surface Consistency

This surface inherits its visual system from `kopdig-web/DESIGN.md`. Shared rules:

- **One-Green Rule:** Emerald is the only accent across all surfaces.
- **Flat-By-Default Rule:** No shadows on any surface.
- **Mono-Money Rule:** This surface has no monetary data, but timestamps follow the mono convention.
- **Soft-Square Rule:** Card radii (10px) match kopdig-web. Icon badge radius (6px) matches input/button radii.
- **Keyboard-First Rule:** Visible focus rings (2px solid emerald, 2px offset) consistent with all surfaces.

## Accessibility

- **WCAG AA contrast:** All text meets minimum contrast ratios against its background (darkened emerald `--color-accent-strong` `#047857` on white = 5.48:1, primary emerald `#059669` on white = 3.77:1 reserved for non-text graphics and focus rings; slate on cool paper = 12:1+).
- **Focus rings:** `outline: 2px solid var(--color-accent); outline-offset: 2px` on all interactive elements.
- **Keyboard navigation:** Tab order follows visual order. Disabled cards are skipped via `tabIndex=-1`.
- **Language:** `lang="id"` on root HTML element. All visible strings in Indonesian.
- **Reduced motion:** No animations on this surface by default; component respects `prefers-reduced-motion` explicitly.

## Artifact Conventions

- **Icons:** Inline SVG matching the stroke convention (strokeWidth=2, strokeLinecap=round, strokeLinejoin=round), or a single allowed icon library (Phosphor / HugeIcons / Radix / Tabler). One family per project.
- **Background:** Solid `#f8fafc` with no radial-gradient overlay (unlike kopdig-web's branded background). The hub is neutral; the POS dashboard carries the decorative background.
- **Fonts:** For production, self-host Geist or load it via `@fontsource/geist`. A Google Fonts `<link>` preload is acceptable for development only.

## Discrepancy Note

kopdig-web's live `globals.css` uses a warm-stone palette (`#fafaf9` ground, `#1c1917` foreground) while its `.impeccable/design.json` and `DESIGN.md` record a cool-slate palette (`#f8fafc` ground, `#0f172a` foreground). This hub's design spec follows the **recorded design.json tokens** (slate) to maintain alignment with PRODUCT.md brand commitments and the `KOPDIG_DEVICE_HUB_PLAN.md` reference. If the ecosystem drifts to stone in the future, this hub should follow the living code of kopdig-web rather than the stale design.json record.
