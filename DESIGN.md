---
name: KOPDIG Device Hub
description: A street-front shop with three counters, one per KOPDIG device, with paper notices and a status note by the door.
colors:
  sky: oklch(0.95 0.02 165)
  wall: oklch(0.945 0.006 230)
  pave: oklch(0.86 0.01 120)
  pave-edge: oklch(0.74 0.012 120)
  pave-line: oklch(0.8 0.01 120)
  deep: oklch(0.36 0.075 165)
  brand: oklch(0.596 0.127 163)
  act: oklch(0.47 0.098 165)
  glass: oklch(0.27 0.045 168)
  felt: oklch(0.37 0.06 165)
  door: oklch(0.3 0.06 168)
  kick: oklch(0.62 0.03 165)
  handle: oklch(0.9 0.03 165)
  riser: oklch(0.84 0.01 230)
  riser-line: oklch(0.76 0.01 230)
  frame: oklch(0.82 0.008 250)
  frame-2: oklch(0.6 0.012 250)
  shade: oklch(0.9 0.008 230)
  shade-2: oklch(0.86 0.01 230)
  paper: oklch(0.995 0.003 95)
  yellow: oklch(0.93 0.12 98)
  tape: oklch(0.88 0.06 85 / 0.78)
  ink: oklch(0.22 0.02 260)
  ink-2: oklch(0.44 0.02 260)
  rule: oklch(0.86 0.01 250)
  blue: oklch(0.42 0.16 262)
  red: oklch(0.5 0.19 27)
  amber: oklch(0.48 0.102 72)
  amber-soft: oklch(0.82 0.15 85)
  chk: oklch(0.45 0.16 262)
  unk: oklch(0.55 0.02 165)
  white: oklch(1 0 0)
  act-hover: oklch(0.42 0.082 165)
  act-press: oklch(0.4 0.08 165)
  sign-ring: oklch(0.8 0.06 165)
  plate-bad-edge: oklch(0.35 0.12 27)
  plate-unk-edge: oklch(0.35 0.02 165)
  plate-old-edge: oklch(0.5 0.11 72)
  plate-chk-edge: oklch(0.3 0.1 262)
  pin: oklch(0.88 0.006 250)
  pin-edge: oklch(0.52 0.01 250)
  nameplate: oklch(0.9 0.02 165)
typography:
  display:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 49px
    fontWeight: 900
    lineHeight: 1.06
    letterSpacing: -0.015em
  headline:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 39px
    fontWeight: 900
    lineHeight: 1
    letterSpacing: -0.01em
  title:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 25px
    fontWeight: 900
    lineHeight: 1.1
  label:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: 0.22em
  body:
    fontFamily: Courier Prime, ui-monospace, monospace
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  typed-small:
    fontFamily: Courier Prime, ui-monospace, monospace
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  handwritten:
    fontFamily: Kalam, cursive
    fontSize: 25px
    fontWeight: 400
    lineHeight: 1.2
  display-tablet:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 40px
    fontWeight: 900
    lineHeight: 1.06
    letterSpacing: -0.015em
  display-mobile:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 34px
    fontWeight: 900
    lineHeight: 1.06
    letterSpacing: -0.015em
  sign-name-mobile:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 40px
    fontWeight: 900
    lineHeight: 1
    letterSpacing: 0.03em
  sign-sub-small:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: 0.14em
  sign-sub:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: 0.18em
  flyer-heading:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 20px
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: 0.2em
  lead-hand:
    fontFamily: Kalam, cursive
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0em
  frame-plate-mobile:
    fontFamily: Gabarito, system-ui, sans-serif
    fontSize: 24px
    fontWeight: 900
    lineHeight: 1
    letterSpacing: 0.16em
rounded:
  none: 0px
  key: 5px
  board: 6px
  bay: 8px
  plate: 12px
  switch: 13px
  glass: 3px
  circle: 50%
  sill: 2px
  key-flyer: 4px
components:
  tab-link:
    backgroundColor: '{colors.act}'
    textColor: '{colors.white}'
    rounded: '{rounded.none}'
    height: 48px
  tab-link-hover:
    backgroundColor: oklch(0.42 0.082 165)
    textColor: '{colors.white}'
  retry-button:
    backgroundColor: transparent
    textColor: '{colors.ink}'
    rounded: '{rounded.none}'
    height: 44px
  retry-button-hover:
    backgroundColor: oklch(1 0 0 / 0.5)
    textColor: '{colors.ink}'
  status-plate:
    backgroundColor: '{colors.act}'
    textColor: '{colors.white}'
    rounded: '{rounded.plate}'
---

# Design System: KOPDIG Device Hub

## Overview

**Creative North Star: "The Street-Front Counter"**

The hub is a shop front on a street. A pale emerald sky band sits over a cool grey wall. A deep emerald sign board names the place, a scalloped awning runs under it, and three bays hang one paper notice each: Web on the door, Desktop and Mobile in the windows. The status is a note pinned to a felt board beside the door, with a hanging plate under the awning that repeats the state word. Pavement tiles and two planters close the page at the foot.

The shop is built from DOM and CSS, never from a picture of a shop. With all copy removed, the awning, the sign board and the taped notices still read as a shop. Paper notices are the only launch targets. Their tear-off tabs are the actions. The memo and the hanging plate are the only status displays on the first screen.

The character is printed and handwritten, not decorative. Typed text (Courier Prime) carries the notice body. A display grotesque (Gabarito) carries the sign and the titles. Handwriting (Kalam) carries asides such as the shortcut hint and the help note. Rotation of a few tenths of a degree on paper and cards is the only irregularity. The hub is light only.

**Key Characteristics:**
- One brand hue, emerald, used for the sign, awning, tabs, plates and planters.
- Paper, tape, pins and felt as the materials. No gradients on surfaces.
- Three launch targets, one per device role, each a paper notice.
- State is shown by colour, icon and word together, never colour alone.
- Motion belongs to the objects: an opening of about 1 s per load, each section appearing once as it scrolls into view (papers pinned, stamps landing, notes slapped on), a sway of the plate on each new verdict, small 180 ms and 200 ms state changes, and eased wheel scrolling. Reduced motion removes all of it and leaves the finished page.

**Confirmed rejections:** the centred headline over identical launch cards; a hero picture of a shop; system display faces for titles.

## Colors

A light palette built on one brand hue. Neutrals are cool grey and warm paper. Blue is the ballpoint ink of the handwritten asides and the checking state. Red and amber are state colours only. Every colour is an OKLCH token on `:root` in `src/index.css`.

### Primary
- **Emerald Act** (`act`, oklch(0.47 0.098 165)): The action colour. Tab links, the memo title band, the hanging plate in the Merespons state and the Web and Mobile primary tabs. White text on it is 6.48:1.
- **Emerald Brand** (`brand`, oklch(0.596 0.127 163)): The reference emerald (#059669). Used for the awning's first stripe and the planter leaves. Decorative, not text.
- **Emerald Deep** (`deep`, oklch(0.36 0.075 165)): The sign board, the rail, the frame of each notice plate, the papan top border and the planter pots.
- **Emerald Sky** (`sky`, oklch(0.95 0.02 165)): The hero sky band and the page background of the top section. Ink on sky is 15.07:1.

### Secondary
- **Ballpoint Blue** (`blue`, oklch(0.42 0.16 262)): Handwritten asides, circled numbers and the checking state stamp. Blue on paper is 8.62:1.
- **Checking Blue** (`chk`, oklch(0.45 0.16 262)): The checking plate fill. White on it is 7.67:1.
- **Signal Red** (`red`, oklch(0.5 0.19 27)): The not-responding plate and stamp. Red on paper is 6.53:1. White on red is 6.62:1.
- **Amber** (`amber`, oklch(0.48 0.102 72)): The stale stamp. Amber on paper is 6.59:1.
- **Amber Soft** (`amber-soft`, oklch(0.82 0.15 85)): The stale plate fill, with ink text (9.83:1).
- **Yellow Memo** (`yellow`, oklch(0.93 0.12 98)): The status memo and the sticky role card. Ink on yellow is 14.17:1. Act on yellow is 5.31:1.

### Neutral
- **Paper** (`paper`, oklch(0.995 0.003 95)): Notices, role cards, rule cards, strips and flyer body. Ink on paper is 17.07:1, ink-2 on paper is 7.66:1.
- **Wall** (`wall`, oklch(0.945 0.006 230)): The facade and the page background below the hero. Also the html background.
- **Pavement** (`pave`, oklch(0.86 0.01 120)): The hero pavement and the footer floor. Pave edge and pave line are its darker tile seam and edge.
- **Ink** (`ink`, oklch(0.22 0.02 260)): Primary text and focus ring. White on ink is 17.31:1.
- **Ink Secondary** (`ink-2`, oklch(0.44 0.02 260)): Secondary text, the footer note, the off and unknown stamps. Ink-2 on pave is 5.09:1.
- **Felt** (`felt`, oklch(0.37 0.06 165)): The notice board surface behind the memo and the papan. Nameplate text on felt is 7.57:1.
- **Glass** (`glass`, oklch(0.27 0.045 168)): Bay glass, lamp hangers and the notch discs at each end of a tear-off tab. Decorative only, no text sits on it.
- **Door** (`door`, oklch(0.3 0.06 168)): The door panel. Kick (`kick`, oklch(0.62 0.03 165)) is its foot band; handle (`handle`, oklch(0.9 0.03 165)) is the door pull.
- **Frame** (`frame`, oklch(0.82 0.008 250)) and **Frame 2** (`frame-2`, oklch(0.6 0.012 250)): Board border, notice-board frame and sills.
- **Shade** (`shade`, oklch(0.9 0.008 230)) and **Shade 2** (`shade-2`, oklch(0.86 0.01 230)): Awning shade stripes and the footer top border.
- **Riser** (`riser`, oklch(0.84 0.01 230)) and **Riser Line** (`riser-line`, oklch(0.76 0.01 230)): The window sill riser and its tile lines.
- **Rule** (`rule`, oklch(0.86 0.01 250)): Row dividers in the notice lists and the key list.
- **Tape** (`tape`, oklch(0.88 0.06 85 / 0.78)): Masking tape on notices. Translucent, so the paper shows through.
- **Unknown Grey-Green** (`unk`, oklch(0.55 0.02 165)): The inconclusive plate and the off-switch track. White on unk is 4.80:1. The off-switch track on sky is 4.18:1, and the state is also written as the word "mati".
- **White** (`white`, oklch(1 0 0)): Text on emerald and red fills, the switch knob, the awning paper stripe.

### shadcn aliases
`background`, `foreground`, `card`, `card-foreground`, `primary`, `primary-foreground`, `muted`, `muted-foreground`, `border` and `ring` alias the tokens above (`--background: wall`, `--foreground: ink`, `--card: paper`, `--primary: act`, `--primary-foreground: white`, `--muted: shade`, `--muted-foreground: ink-2`, `--border: rule`, `--ring: ink`). No shadcn component is imported by the hub, so the aliases are unused on the page.

### Gamut and literal values
- **Gamut-trimmed tokens:** the amber token (oklch(0.48 0.102 72)) and the deep emerald token (oklch(0.36 0.075 165)) are gamut-trimmed, meaning their chroma is held down so they stay within the sRGB range. Do not raise their chroma to match the brand hue.
- **Literal one-off colours:** a few values are written inline in `storefront.css` and are not tokens: sign inset ring `oklch(0.8 0.06 165)`; plate borders `oklch(0.35 0.12 27)`, `oklch(0.35 0.02 165)`, `oklch(0.5 0.11 72)`, `oklch(0.3 0.1 262)`; hover and pressed fills `oklch(0.42 0.082 165)` and `oklch(0.4 0.08 165)`; the retry hover `oklch(1 0 0 / 0.5)`; the tab top dash `oklch(1 0 0 / 0.8)`; the nameplate `oklch(0.9 0.02 165)`; pin `oklch(0.52 0.01 250)` and `oklch(0.88 0.006 250)`; shadow inks `oklch(0.15 0 0 / 0.4)`, `oklch(0.1 0 0 / 0.55 to 0.6)`; tape shadow `oklch(0.5 0.04 85 / 0.25)`; glint `oklch(1 0 0 / 0.07)`. They are recorded here so they are not mistaken for new tokens.
- **Theme colour:** the `viewport` export in `src/app/layout.tsx` sets `theme-color` to `#e3f3eb`, a hex approximation of the sky token. It is not the normative value.

### Contrast (measured, all 25 pairs pass)

| Pair | Ratio | Use |
|---|---|---|
| ink on paper | 17.07:1 | notice text |
| ink-2 on paper | 7.66:1 | secondary notice text |
| ink on sky | 15.07:1 | headline, focus ring |
| ink on pave | 11.34:1 | pavement hint (25px Kalam) |
| ink-2 on pave | 5.09:1 | footer note |
| white on act | 6.48:1 | tab label, plate |
| white on act hover | 8.10:1 | tab hover |
| white on act pressed | 8.84:1 | tab pressed |
| white on red | 6.62:1 | not-responding plate |
| white on unk | 4.80:1 | inconclusive plate |
| white on chk | 7.67:1 | checking plate |
| ink on amber-soft | 9.83:1 | stale plate |
| ink on yellow | 14.17:1 | memo |
| act on yellow | 5.31:1 | memo link text |
| red on paper | 6.53:1 | stamp |
| amber on paper | 6.59:1 | stamp |
| blue on paper | 8.62:1 | aside, numbers |
| blue on yellow | 7.15:1 | sticky card aside |
| white on ink | 17.31:1 | flyer heading |
| nameplate on felt | 7.57:1 | nameplate |
| white on deep | 10.47:1 | sign |
| act switch track on sky | 5.64:1 | switch on (non-text) |
| unk switch track on sky | 4.18:1 | switch off (non-text, also labelled "mati") |
| ink focus ring on sky | 15.07:1 | focus (non-text) |
| ink focus ring on paper | 17.07:1 | focus (non-text) |

## Typography

**Display Font:** Gabarito (fallback `system-ui, sans-serif`). Self-hosted, latin subset, variable 400 to 900.
**Body Font:** Courier Prime (fallback `ui-monospace, monospace`). Self-hosted, latin subsets at 400 and 700.
**Hand Font:** Kalam (fallback `cursive`). Self-hosted, latin subsets at 400 and 700.

**Character:** Gabarito is a heavy grotesque for the sign and titles. Courier Prime is the typewriter for notice text and the body. Kalam is the ballpoint hand for asides and the hint. Three faces, each with a single job.

### Hierarchy
- **Display** (900, 49px, line-height 1.06, letter-spacing -0.015em): The H1 "Pilih aplikasi sesuai peran Anda." Clamps to 40px below 1200 px and to 34px below 720 px.
- **Sign name** (900, 61px, line-height 1, letter-spacing 0.03em): "KOPDIG" on the sign board. Clamps to 40px below 720 px.
- **Headline** (900, 39px, line-height 1, letter-spacing -0.01em): Notice titles and the papan rules heading.
- **Title** (900, 25px, line-height 1.1): Role card titles.
- **Flyer heading** (900, 20px, line-height 1.2, letter-spacing 0.2em, uppercase): Flyer header on ink.
- **Plate word** (900, 16px, line-height 1.15, letter-spacing 0.05em): The state word on the hanging plate and the stamps (900, 16px, letter-spacing 0.07em, uppercase).
- **Tab label** (800, 16px, line-height 1, letter-spacing 0.03em): Tear-off tab text.
- **Strip heading** (800, 14px, line-height 1.2, letter-spacing 0.22em, uppercase): Section labels on the papan.
- **Frame plate** (900, 30px, letter-spacing 0.16em): "KOPDIG" on the notice board frame. 24px below 720 px.
- **Body** (Courier 400, 16px, line-height 1.5): Lead and body copy. Measure is capped at 24ch for the lead.
- **Notice text** (Courier 400, 14px, line-height 1.35 to 1.45): Notice bullets, memo text, role text and rule text.
- **Label** (Courier 700, 12px, line-height 1.2): Notice "need" line with its icon.
- **Hand** (Kalam 400, 25px, line-height 1.2): Pavement hint, role "go" line, circled numbers.
- **Help note** (Kalam 400, 31px, line-height 1.25): The help card. 25px below 720 px.
- **Lead hand** (Kalam 400, 20px, line-height 1.2): The status-reading note.
- **Key chip** (Courier 700, 14px): The keyboard key glyphs, in 28px boxes.

Weights actually used: Gabarito 700, 800, 900. Courier Prime 400, 700. Kalam 400, 700.

Headings and the help note use `text-wrap: balance`, and running text uses `text-wrap: pretty`, so a title does not strand one word and a paragraph does not end on one. Both are ignored where unsupported.

Literal sizes used in `storefront.css`: 12, 14, 16, 20, 24, 25, 30, 31, 34, 39, 40, 49, 61 px. The 24, 30, 34 and 40 values are the responsive or secondary sizes that the first list leaves out.

Tracking values used: -0.015em, -0.01em, 0.02em, 0.03em, 0.04em, 0.05em, 0.07em, 0.08em, 0.14em, 0.16em, 0.18em, 0.2em, 0.22em, 0.26em. Uppercase is applied only to stamps, plates, flyer heading, strips, board title, notice "for" line, sign sub and key labels.

### Named Rules
**The Three Faces Rule.** Gabarito is for the sign, titles and tab labels. Courier is for typed text. Kalam is for handwriting only.

## Layout

The layout is a single page of three bands: the hero (sky band with titleblock, sign, switch, awning, bays and pavement), the papan (felt notice board), and the footer floor with planters. The container is `min(1328px, 100% - 32px)` at the full tier, centred. The papan and the footer keep to the same column on wide screens: their side padding is `max(96px, (100% - 1328px) / 2)`, so from about 1520 px up the board is exactly as wide as the facade. Spacing values are literal; no spacing tokens exist.

**Observed spacing values (px):** 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 31, 34, 36, 40, 44, 52, 56, 96, 100 (gaps, paddings and the bay offset).

Breakpoints (from `storefront.css`):

| Query | Changes |
|---|---|
| base (1200 px and up) | Hero min-height 900px. Top band 238px high. Titleblock absolute at top 34px. Shortcut switch absolute at top 40px right. Sign absolute at top 142px, 700px wide, 96px high. Plate hangs absolute at top 98px. Bays: 252px board column plus three equal columns, 26px column gap, padding 16px 31px 0 19px. Papan padding 100px max(96px, (100% - 1328px) / 2) 96px. Role notes in a four-column grid, each column up to 260px, so the row narrows with the board and never leaves one note alone. Rules block and flyer in a 1fr and 360px grid. Floor 172px high with padding 56px max(96px, (100% - 1328px) / 2) 0 max(176px, (100% - 1328px) / 2 + 80px). Planters stand beside the column, max(16px, (100% - 1328px) / 2 - 80px) from each screen edge. |
| max-width 1199 px | H1 40px. Top band auto height with a two-column grid (title, switch). Sign moves below the top band (relative, 40px top margin, full-width row, centred, width min(700px, 100%)). Board becomes full width and auto height. Memo margin 14px 16px 16px. Plate becomes relative 210px wide, centred. Rules grid collapses to one column. Role notes in two columns, each up to 360px. |
| 1024 to 1199 px | Bays are three equal columns with 26px row gap. |
| 720 to 1023 px | Bays are one column with 28px row gap, padding 28px 24px 40px. Board and bays are full width up to 520px, centred. |
| 720 to 899 px | With a mouse, the shortcut switch wraps (max width 250px) so the key chips drop under it and the headline keeps two lines. |
| max-width 959 px | The status rules go one to a row, because two stamps side by side no longer fit. |
| max-width 719 px | Hero min-height 0. Everything stacks. Sign is full width with min-height 96px and padding 18px 24px, and its content wraps. Shortcut switch wraps and is left-aligned. Lamps hidden. Sign name 40px. Sign sub keeps 12px, tracked 0.14em, nowrap. H1 34px. Bays one column, padding 28px 16px 40px. Board max 440px. Bay max 560px. Pavement auto height. Hint static at 20px. Papan padding 56px 16px 48px. Pend cones hidden. Frame border 8px. Rules card padding 24px 20px 26px. Help note 25px. Rules grid one column; role notes stay in two columns. Floor padding 40px 20px 0. Planters hidden. |
| max-width 519 px | Role notes in one column, up to 340px, centred, with no offset on the even notes so the gaps are equal. |
| max-width 389 px | The sign stacks: name over tagline, centred, padding 22px 20px. The tagline would otherwise touch the sign's inner line. |
| pointer: coarse | Key chips and the pavement hint hidden. Tab key glyphs and the retry key glyph hidden. Rules card one column. |
| hover: hover | Hover lift and tab and retry hover fills apply only here. |
| forced-colors: active | The switch track gets a 2px outline, the knob and the on state use ButtonText, Highlight and HighlightText, and the sign gets an outline, because contrast themes drop backgrounds and shadows. |
| prefers-reduced-motion: reduce | See Motion. |

The 1023 and 1024 boundary is a deliberate gap between the stacked and three-bay layouts. The 719 and 720 boundary separates phone from tablet.

## Elevation & Depth

Depth comes from contact shadows and rotation, not from layered glass. Surfaces are paper, board or felt. Paper notices, memo, strips and cards cast two shadows: a 1px tight contact line and a larger blurred drop, offset down and with a negative spread so the drop hugs the paper edge. The sign uses an inset ring rather than a drop. Nothing uses a hard offset shadow.

### Shadow Vocabulary
- **Paper notice rest** (`box-shadow: 0 1px 1px oklch(0.15 0 0 / 0.4), 0 9px 12px -7px oklch(0.1 0 0 / 0.55)`): Notices at rest.
- **Paper notice lifted** (`box-shadow: 0 1px 1px oklch(0.15 0 0 / 0.4), 0 14px 16px -8px oklch(0.1 0 0 / 0.6)`): Notice when its glass pane is hovered or the notice has focus-within, paired with a 3px upward translate.
- **Memo** (`box-shadow: 0 1px 1px oklch(0.15 0 0 / 0.4), 0 7px 10px -6px oklch(0.1 0 0 / 0.55)`): The yellow status memo.
- **Card** (`box-shadow: 0 1px 1px oklch(0.15 0 0 / 0.4), 0 9px 12px -7px oklch(0.1 0 0 / 0.6)`): Role, rule, flyer and help cards.
- **Strip** (`box-shadow: 0 1px 1px oklch(0.15 0 0 / 0.4), 0 5px 8px -5px oklch(0.1 0 0 / 0.6)`): Section heading labels on the papan.
- **Tape** (`box-shadow: 0 1px 1px oklch(0.5 0.04 85 / 0.25)`): Masking tape pieces.
- **Pin** (`box-shadow: 0 3px 3px -1px oklch(0.1 0 0 / 0.35)`): Push-pin heads on cards.
- **Sign inset ring** (`box-shadow: inset 0 0 0 12px var(--deep), inset 0 0 0 14px oklch(0.8 0.06 165)`): The sign board edge. This is a ring, not a shadow.

### Named Rules
**The Paper Lifts Rule.** Paper is flat at rest, with a contact line and a soft drop. It lifts by 3px and deepens its drop only when its glass pane is hovered or it has focus-within, and only on hover-capable pointers. The glass pane takes the pointer and never moves, so the paper cannot slide out from under a pointer resting on its lower edge.

## Shapes

Square paper, round hardware. Paper notices, tabs, memo, cards, strips and the frame plate have a radius of 0. The corners that are rounded are the ones that imitate hardware: the bay frame (8px), the board (6px), the glass (3px), the hanging plate (12px), the sign board (12px), the switch track (13px, half its 26px height, so it reads as a pill without a 999px value), the knob and pins (50%), and the circled numbers (50%). Keys use 5px and key glyphs in the flyer use 4px.

Tape is a translucent rectangle (58 by 20px) rotated 38 degrees at each top corner. Pins are 18px circles. The awning is a scalloped SVG tile of 121.727px repeat. The pendant cones above the papan are two small trapezoids on 4px cords.

Notices are rotated between -0.5 and 0.4 degrees. Role cards alternate -0.6 and 0.5 degrees. The memo is rotated 0.5 degrees. The help note is rotated -1.2 degrees. The stamps are rotated -4 degrees, or -2 degrees inside the rules card.

## Components

Each component below is a named element in `src/components/storefront/`.

### Sign (Facade.tsx `Sign`)
A deep emerald board, 96px high, with the name "KOPDIG" in Gabarito 900 61px and a two-line sub label in Gabarito 700 12px, uppercase, right aligned. Two lamps hang above it: 40px glass hangers with a clipped glass head. Lamps are hidden below 720 px.

### Awning (`Awning`)
A 124px band of a repeating scalloped pattern: emerald stripe, white paper stripe, shade-coloured scallop circles. The pattern is an SVG tile of 121.727 by 124 units.

### Bay door and window (`Bay`)
A bay is a deep frame (12px padding, 8px radius) around glass (3px radius). The door bay has a door panel (78px, door colour, kick band 20px, handle 12px by 52px). The window bay has a sill (10px, frame-2) and a riser (70px, riser colour, with four vertical tile lines and one horizontal line). The door bay holds the Web notice. The window bays hold Desktop and Mobile.

### Notice (`Notice`)
A paper notice. It has two tape pieces, a head row (a 40px circled client key in blue Kalam, and a "need" label with an 18px icon: "Perlu internet" with the wi icon, or "Bekerja offline" with the wo icon), the title (Gabarito 900 39px), the role line (Gabarito 800 12px uppercase), a numbered list of three bullets (Courier 14px, counter in blue), and a tear-off tab at the foot.

- **Configured (link):** The tab is an `a` (48px, emerald act fill, white 800 16px label, 2px dashed top border, 18px glass notches on each end). Its label is the action (Buka, Unduh Penginstal, Pasang), then the action icon, then a screen-reader suffix. Its key glyph (1, 2 or 3) is on the right, hidden on coarse pointers.
- **Not configured (inert):** The tab is a paragraph, not a link, with a 2px dashed rule border, transparent fill, ink-2 text and two lines: "Belum tersedia." and "Hubungi admin cabang." It is not a tab stop.

### StatePlate (`StatePlate`)
A hanging plate under the awning. Two 22px ink strings meet a 210px-wide emerald plate with a 3px deep border and 12px radius. It shows "Backend" in small caps and the state word with its icon. It is `aria-hidden` because the memo carries the same word. Fill and border follow the state (see States).

### InfoBoard memo (`InfoBoard`)
An aside titled "Informasi" in a 30px emerald band over a felt board (8px frame, 6px radius, 252px wide, 308px high). Inside is a yellow memo, rotated 0.5 degrees, with a pin. The memo holds the title "Status backend", the status stamp inside a polite live region, the check line ("Diperiksa {time}, {ago}." or the lead line), the note line, and the retry button.

### StatusStamp (`Stamp.tsx`)
A double-ruled box (3px double currentColor, or dashed for off), 16px Gabarito 900 uppercase, tracked 0.07em, rotated -4 degrees, with multiply blend. It holds the state icon and the state word. Colour follows the state. The stamp pops in at 200 ms when its state changes.

### Retry button (`InfoBoard`)
A 44px outlined button (2px ink border, Courier 700 14px), with the re icon, "Periksa ulang" and a key glyph R. Disabled while loading through `aria-disabled` (opacity 0.6, cursor progress). Clicks are ignored while busy.

### Titleblock (`Header.tsx`)
The H1 "Pilih aplikasi sesuai peran Anda." in Gabarito 900 49px, and a lead line in Courier 16px, 24ch measure: "Desktop bekerja offline saat koneksi terputus."

### ShortcutSwitch (`Header.tsx`)
A switch button (`role="switch"`, 44px tall, label "Pintasan keyboard", state word "aktif" or "mati") with a 44 by 26px track and a 20px knob. The track is emerald act when on and unk when off. Four key chips (1, 2, 3, R) sit beside it. They dim to 35% opacity when shortcuts are off. Chips are hidden on coarse pointers.

### Pavement (`Facade.tsx` `Pavement`)
A 120px paving band with 120px tile lines and a 10px pave-edge strip on top. The handwritten hint "Tekan 1, 2, atau 3 untuk membuka." sits 46px from the top, left of centre. It is shown only when shortcuts are on and at least one client has a URL.

### Floor with planters (`Floor`)
A footer with a 14px shade-2 top border, pave fill, 172px height and a 14px ink-2 Courier note: "© {year} KOPDIG. Koperasi Digital." Two 80 by 140px planters flank it, each a deep pot with three brand-green circles. The planters are not clipped, so the side leaves show whole, and they stand beside the 1328px column on wide screens. Planters are hidden below 720 px. The footer is the page's `footer` landmark.

### NoticeBoard strips (`NoticeBoard.tsx`, the papan)
A felt notice board under a 12px deep top border, with pendant cones above it. It has a 14px frame in the frame colour around felt, with a frame plate in emerald act ("KOPDIG" and "Papan informasi"). Sections use strip headings: "Siapa membuka apa" and "Pintasan dan status".

### Role cards
Four paper cards with a pin each: Kasir, Admin dan kasir senior, Pemilik dan pengelola, Anggota koperasi. Each has a title (Gabarito 900 25px), a line of text (Courier 14px) and a "go" line in Kalam 25px blue with circled numbers. The fourth card is sticky, yellow, and reads "pilih satu". Cards alternate rotation and offset. They sit in a grid: four columns from 1200 px, two below that, one under 520 px. The numbers on the second card wrap as a group, so one circle is never left alone on a line.

### Rules card
A paper card titled "Membaca status" with a Kalam note that changes with the auto-fetch flag. It lists the six states in a two-column grid (one column below 960 px), each numbered in blue Kalam with its stamp and one line of guidance. The text of a rule sits directly under its stamp whatever the height of its neighbour. Those six stamps are a legend, not live state.

### Flyer
A paper card with an ink heading band ("Pintasan keyboard", white on ink), a key list (keys 1, 2, 3, R with their actions, Courier 700 16px, rule dividers) and a short note. Below it, four vertical slits show the same keys, with dashed ink dividers.

### Help note
A yellow card rotated -1.2 degrees, with Kalam 31px blue text: "Status tidak membaik setelah periksa ulang? Hubungi admin cabang."

### Nameplate
A Gabarito 700 12px uppercase line, tracked 0.18em, in light emerald (oklch 0.9 0.02 165) on felt: "Papan informasi KOPDIG". Aligned to the right on wide screens and left on phones.

### States

The six health states come from `src/lib/health-view.ts`. The memo shows the stamp, the check line and the note. The hanging plate shows the same word.

| Key | Word | Icon | Stamp colour | Plate fill and text | Memo lead | Memo note |
|---|---|---|---|---|---|---|
| chk | Memeriksa | re (arrows) | blue | chk fill, white | "Menunggu jawaban backend." | "Paling lama 5 detik." |
| off | Belum diperiksa | ci (dashed circle) | ink-2, dashed box | paper fill, ink text, dashed border | "Belum ada hasil." (auto on) or "Pemeriksaan otomatis mati." (auto off) | "Tekan Periksa ulang." |
| old | Sudah lama | cl (clock) | amber | amber-soft fill, ink text | none (check line shows) | "Tekan Periksa ulang." |
| ok | Merespons | ok (tick) | act | act fill, white | none (check line shows) | "Tidak diperbarui otomatis." |
| bad | Tidak merespons | x (cross) | red | red fill, white | none (check line shows) | "Periksa koneksi, lalu coba lagi." |
| unk | Belum pasti | q (question) | ink-2 | unk fill, white | none (check line shows) | "Hubungi admin cabang." |

When a check exists, the memo line reads "Diperiksa {HH.MM}, {ago}." The ago text is "baru saja", "{n} menit lalu", "{n} jam lalu" or "{n} hari lalu". A result older than 5 minutes is `old`, whatever its status.

**Notice states:** configured link at rest (act tab); hover (tab fill oklch 0.42 0.082 165, hover-capable pointers only); pressed (tab translates 2px, fill oklch 0.4 0.08 165, for 380 ms after a keyboard or mouse launch); focus-visible (white 3px outline with 6px ink halo); inert box (dashed, no hover, no link); glass pane hover or notice focus-within (paper lifts 3px; sibling notices in the same row dim to 78% opacity on hover-capable pointers).

**Shortcut switch states:** on (act track, knob right, word "aktif", chips at full opacity); off (unk track, knob left, word "mati", chips at 35%); focus-visible (same focus ring).

**Retry states:** idle; hover (white 50% fill, hover-capable pointers only); active (2px translate); busy (aria-disabled, 60% opacity, progress cursor, the arrows turn); focus-visible.

## Iconography

Eleven Phosphor icons (`@phosphor-icons/react`), one family and one weight: `bold`, which sits beside the 800 and 900 display type. Each is imported by itself from `@phosphor-icons/react/dist/csr/<Name>`, so only these eleven ship. They are filled paths that follow `currentColor`, so there is no stroke to style. Size is 20px by default and 18px in notice "need" lines. Icons are `aria-hidden`, `focusable="false"` and never stand alone. The wrapper is `Icon` in `src/components/storefront/icons.tsx`; the short names below are its keys.

| Name | Phosphor icon | Used for |
|---|---|---|
| ok | Check | Merespons stamp and plate |
| re | ArrowClockwise | Memeriksa stamp and plate; retry button |
| x | X | Tidak merespons stamp and plate |
| q | Question | Belum pasti stamp and plate |
| cl | Clock | Sudah lama stamp and plate |
| ci | CircleDashed | Belum diperiksa stamp and plate |
| wi | WifiHigh | "Perlu internet" need label |
| wo | WifiSlash | "Bekerja offline" need label |
| up | ArrowUpRight | Buka tab (opens in a new tab) |
| dl | DownloadSimple | Unduh Penginstal tab |
| ph | DeviceMobile | Pasang tab |

No glyph icons (emoji or font icons) are used.

The favicon and the iOS home-screen icon are one mark: the striped awning over a white K on deep emerald. `public/favicon.svg` has rounded corners; `public/apple-touch-icon.png` (180 px) is square and full bleed, because iOS rounds it itself.

## Do's and Don'ts

### Do:
- **Do** use emerald act (`act`) for every action fill, and only for actions and the state "Merespons".
- **Do** pair every state colour with its icon and its word, at the stamp and at the plate.
- **Do** keep launch targets as paper notices with tear-off tabs.
- **Do** use the Courier type for notice text and the Kalam hand for asides only.
- **Do** keep Phosphor `bold`, imported one icon at a time, for any new icon.
- **Do** write visible copy in Indonesian with `id-ID` time format (for example 14.32).

### Don't:
- **Don't** make an unconfigured client a link or a tab stop. Render the inert box.
- **Don't** let a state colour stand alone. The word and icon always appear with it.
- **Don't** put minutes in the live state word. Only the word is announced.
- **Don't** add a dark theme. The hub is light only.
- **Don't** introduce a second brand hue. Blue, red and amber are ink and state colours.
- **Don't** claim that an app works. The page reports when a check ran and what it saw.
- **Don't** use em or en dashes in visible text. Use periods, commas or colons.
- **Don't** call the desktop client "klien". Use "aplikasi".

## Motion

Durations in use: 180 ms for state, press and hover changes (switch track and knob, key chip opacity, retry fill and translate, tab fill and translate, plate fill and text); 200 ms for notice lift (translate, opacity, box-shadow) and the stamp pop (scale 1.25 and rotate to -4 degrees, opacity 0 to 1). The JavaScript pressed flash lasts 380 ms. The clock re-renders the check age every 60 seconds from the local clock, with no request.

Easing: `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` for every CSS transition and the stamp animation. GSAP uses `expo.out` for the opening (the same deceleration) and `sine` for the sway. There is no bounce or elastic curve.

**The opening** is the shop opening for the day. It runs once per load, in a GSAP timeline of about 1 s, and never blocks input. The headline and lead rise 14px and fade in (600 ms, 70 ms apart), the shortcut switch slides in from the right, and the sign switches on from its middle (`clip-path`, 600 ms). The awning rolls down from the rail (`clip-path` inset, 750 ms). The memo and the three notices print from the top down (`clip-path`, 500 ms each, 60 ms apart, starting at 120 ms). The plate fades in at 300 ms, as the awning lands, and sways from 450 ms with a 5 degree amplitude. The pavement hint, when there is one, fades up at 600 ms. It plays once per mount: turning reduced motion off again later does not replay it. Everything is visible by default: the hidden start state is set before the first paint, and every inline style is cleared when the timeline ends, so the finished page is pixel-identical to the page without motion.

**Notices animate only `clip-path`.** GSAP folds the CSS `rotate` and `translate` properties into an inline `transform`, which would stop the hover lift. The clip box reaches 10% past the paper on every side, so tape and shadow are never cut. The papers on the board have no hover state, so they do move; each one clears every inline style when it has landed, and the stylesheet's rotation takes over again.

**Section appearances.** Every section below the hero appears once, when its item rises above the lowest tenth of the viewport. An IntersectionObserver follows each item, so on a phone the papers appear one at a time. Items that enter together are staggered in reading order (rows top to bottom, left to right within a row), 70 ms apart, capped at 420 ms. Each gesture belongs to its object:
- The board fades in and rises 26px (800 ms) while its two pendant lamps swing and settle.
- A section label is pulled out from the left (`clip-path`, 550 ms).
- A pinned paper (the role cards, the rules card, the flyer) drops 20px a little crooked (600 ms), and its pin is pressed home 200 ms later.
- The six status stamps in the rules card land one by one after the paper is up (scale 1.35 to 1, 220 ms, 70 ms apart).
- A sticky note (the yellow role card and the help note) is slapped on: it comes in at 1.14 scale and settles flat (420 ms).
- The nameplate fades up. The planters grow from their pots (scale 0.78 to 1, 700 ms) and the footer line fades up.

Everything is visible by default, and the hidden start state is set before the first paint. Reduced motion hides nothing. A print shows everything at once. Every reveal clears all of its inline styles when it ends, so the finished page is pixel-identical to the page without motion. The observer follows a label's row, not the label: Chrome counts an element's own `clip-path`, so a fully clipped label would never count as visible.

**The verdict sway** is a damped swing of the plate about its top centre (3.2 degree amplitude, about 0.9 s, five steps on `sine`). It runs on each new state except "Memeriksa", and a new sway replaces one in flight.

**Checking** turns the arrows (1.1 s linear loop) on the retry button, the memo stamp and the plate while a check is in flight. The rules-card stamp for "Memeriksa" stays still.

**Scrolling** uses Lenis (`lerp: 0.1`) on the shared GSAP ticker. It eases the wheel only: touch and keyboard scrolling stay native, and the Tab, arrow, page, Home, End and Space keys cancel a wheel glide at once so the browser can move focus and scroll. Lag smoothing is off while Lenis runs and restored when it stops. Lenis starts and stops live as `prefers-reduced-motion` changes.

Hover-only rules sit inside `@media (hover: hover)`: tab hover fill, retry hover fill, notice lift and sibling dim. The glass pane takes the pointer; the paper inside it lifts. Pressed states (`.is-pressed` and `:active`) apply to every pointer.

**Reduced motion** (`prefers-reduced-motion: reduce`): the opening, the section appearances, the sway and the checking spin do not run, and Lenis is not started. Transitions and animations are set to none on notices, tabs, plates, retry, switch track and knob, key chips and the stamp pop. Hover and press translates are removed. Colour and opacity changes that a user needs to read still happen at once. Status changes stay perceivable without animation.

## Interaction and Keyboard

- **Keys 1, 2 and 3** activate the Web, Desktop and Mobile clients. If the client has a link, the link is clicked. Otherwise the page announces "belum tersedia".
- **R** retries the health check when no check is running.
- **Ignored keydowns:** repeats, already prevented events, any modifier (meta, ctrl, alt, shift), and editable targets (input, textarea, select, contentEditable).
- **Shortcuts on or off:** the switch turns all keys off. With shortcuts off, `aria-keyshortcuts` is removed from the tabs and retry.
- **Focus ring:** `:focus-visible` shows a 3px white outline with a 6px ink halo on every interactive element.
- **Tap targets:** tab 48px high (min 48px for the inert box), retry 44px, switch 44px.
- **Keyboard order (DOM order):** shortcut switch, retry, Web tab, Desktop tab, Mobile tab. The papan below has no focusable items.

## Accessibility

- **Live regions:** a visually hidden polite, atomic region carries launch and unavailable messages ("Membuka {title} di tab baru." and "{title} belum tersedia. Hubungi admin cabang."). Each message uses a new keyed node, so a repeat is announced again. The memo stamp is a polite status region that carries only the state word.
- **Heading order:** one H1 (hero title). H2 for "Informasi", each notice title, "Siapa membuka apa", "Pintasan dan status", the papan frame. H3 for memo title, role cards, rules card and flyer heading.
- **Landmarks:** `main` (hero section, papan section, live region), `section` with labels (hero, papan, rows), `aside` (Informasi board), `footer` (floor).
- **Hidden decoration:** all SVG art, pins, tapes, planters, lamps, plates and key chips in the switch are `aria-hidden`.
- **Coarse pointers:** key chips, pavement hint, tab key glyphs and retry key glyph are hidden, because keyboard hints do not apply to touch. The shortcut switch stays so shortcuts can be turned off (WCAG 2.1.4, touch-primary devices).
- **Reduced motion:** see Motion.
- **Contrast:** see the table in Colors. Non-text parts (switch track, focus ring) meet 3:1.
- **Status by more than colour:** every state has an icon and a word.
- **Forced colors:** the switch and the sign keep an outline in Windows contrast themes, and the on and off states differ by fill and knob position (checked in a light and a dark contrast theme).
- **Text spacing:** with line height 1.5, letter spacing 0.12em, word spacing 0.16em and paragraph spacing 2em applied (WCAG 1.4.12), no visible text is clipped and nothing scrolls sideways at 390 and 1280 px.
- **Touch:** links and buttons have no tap highlight and use `touch-action: manipulation`, so a quick double tap on "Periksa ulang" does not zoom the page. Pinch zoom stays on.

## Copy

- **Language:** Indonesian throughout. `lang="id"` on the document.
- **Times:** `id-ID` locale, `hour` and `minute` two-digit, so 14:32 renders as "14.32".
- **No em or en dashes** in visible text.
- **Word choice:** "aplikasi" for the apps. The desktop action is "Unduh Penginstal". Client role labels are "Untuk Manajemen & kasir", "Untuk Terminal kasir" and "Untuk Pemilik & admin".
- **State words (exact):** Memeriksa, Belum diperiksa, Sudah lama, Merespons, Tidak merespons, Belum pasti.
- **Switch words:** aktif, mati.
- **Check line:** "Diperiksa {HH.MM}, {ago}." with ago as "baru saja", "{n} menit lalu", "{n} jam lalu" or "{n} hari lalu".

## Known Gaps

1. With no client URLs, the pavement shows no key hint, and the notices show the dashed inert box ("Belum tersedia." and "Hubungi admin cabang."). This is the state as shipped.
2. On touch-primary devices the key chips and the key hint are hidden, but the shortcut switch and the keyboard flyer remain. This is intended for WCAG 2.1.4, and the flyer is still visible on touch screens.
3. Four font files are latin subsets (Gabarito variable 400 to 900; Courier Prime 400 and 700; Kalam 400 and 700), licensed under SIL OFL 1.1. Texts are in `src/assets/fonts/licenses/`.
4. The Desktop wording "Bekerja offline saat koneksi terputus" awaits confirmation from the kopdig-desktop owner.
5. The behaviour suite ran in Chromium only. The opening, Lenis, the hover lift and motion parity were also checked in Firefox 157. WebKit was not tested (it would not launch in the build environment).
6. Automation: the opening runs for about 1 s after load, and the part of a notice that has not printed yet is not hit-testable, so a click on its tab can miss until it has. Sections below the hero stay hidden until they scroll into view, so a full-page screenshot taken without scrolling shows the board empty. Lenis eases a wheel gesture for about a second. Test runners should emulate `prefers-reduced-motion: reduce`, or wait for the opening and scroll through the page first.

## Not Canonized

These shapes exist in the build and are defects under the craft floor. They are not rules for future surfaces:
- Uppercase, tracked, small labels that behave like kickers or eyebrows: the papan strip headings, the board title band, the notice "for" line and the sign sub line. They are kept as shipped, not as the house style.
