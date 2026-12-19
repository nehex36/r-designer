---
name: Databricks style notes
description: A warm, editorial enterprise-data look: deep teal-navy and warm off-white bands, a single hot orange-red action colour, friendly geometric sans headlines paired with uppercase mono eyebrow labels.
observed_from: https://www.databricks.com/ ; https://www.databricks.com/product/data-intelligence-platform (redirects to /product/platform)
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Databricks. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Databricks: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # main page background, nav bar
  background-warm: "#F9F7F4"   # alternate light section band
  surface: "#EEEDE9"           # warm grey panels and cards
  surface-dark: "#1B3139"      # dark teal-navy bands, cards on dark
  surface-darkest: "#0B2026"   # deepest dark panels / hero areas
  text: "#1B3139"              # body and headings on light (a dark teal, not black)
  text-on-dark: "#FFFFFF"
  text-muted: "#618794"        # secondary text, captions
  text-muted-soft: "#90A5B1"   # tertiary text, subtle borders on dark
  border: "#EEEDE9"            # hairlines on light
  border-dark: "#143D4A"       # lines on dark bands
  accent: "#EB1600"            # primary buttons
  accent-hover: "#FF3621"      # lighter, brighter red-orange for hover and borders
  accent-soft: "#FF5F46"       # coral used for highlighted words and small links on dark
  link: "#016BC1"              # inline text links on light, a clear mid blue
  overlay-dark: "rgba(237,242,248,0.10)"  # translucent chips/cards on dark
  overlay-dark-faint: "rgba(237,242,248,0.05)"
  overlay-slate: "rgba(144,165,177,0.15)"
font:
  heading: "DM Sans -> free substitute: DM Sans (Google Fonts)"
  body: "DM Sans -> free substitute: DM Sans (Google Fonts)"
  mono: "DM Mono -> free substitute: DM Mono (Google Fonts), fallback ui-monospace"
type-scale-px: [12, 14, 16, 20, 24, 28, 40, 44, 48]
weights: [400, 500, 600]
line-height: { body: 1.5, heading: 1.2 }   # 16/24 body; 44/52, 40/48, 28/36, 20/28 headings
radius-px: { small: 2, medium: 4, large: 16, pill: 20 }
spacing-px: [8, 16, 24, 32, 40, 64, 96]
max-content-width-px: 1136
shadow: { card: "layered soft stack, e.g. 0 2px 3px rgba(27,49,57,.02), 0 4px 8px rgba(27,49,57,.04), 0 16px 24px rgba(27,49,57,.04), 0 32px 40px rgba(27,49,57,.05), 0 72px 104px rgba(27,49,57,.07)", popover: "0 0 18px rgba(0,0,0,.2)" }
```

## Feel
Calm, confident and a little editorial rather than techy-neon. Large medium-weight sans headlines on generous white or warm cream, broken by full-width dark teal bands, with one saturated red-orange used sparingly for actions. Small uppercase monospace labels give it an engineering-notebook accent.

## Colour use
Most of the page is white and warm off-white (#F9F7F4, #EEEDE9) with dark teal text; roughly a quarter of the sections flip to dark teal (#1B3139 / #0B2026) with white text. The red-orange (#EB1600) appears almost only on primary buttons and a few highlighted headline words (coral on dark). Links in running text are blue (#016BC1). Muted blue-grey (#618794) handles secondary copy. No gradients were noticeable in content areas; depth comes from big, very soft shadows on cards.

## Type
One family, DM Sans, does everything. Headlines are weight 500 (not bold) at 40-48px with tight-ish 1.2 line height and normal letter-spacing; card titles 20px at 600; body 16px/24px at 400, with lead paragraphs at 24px/32px. Eyebrows and section tags ("Discover" style) are DM Mono, about 14px, uppercase, often with a slight tracking. Sentence case for headings. A partial headline word is often tinted coral to emphasise it.

## Layout
Content sits in a centred column about 1136px wide with generous vertical padding between sections (roughly 64-96px). The first screen is a white hero with a left-aligned large headline, a one-line lead paragraph and two buttons (primary red, secondary dark), with imagery or an illustration on the right; directly below is a dark band with a mono strip label and a trust/logo row. Sections alternate light, warm light and dark; feature areas use two- or three-column grids of rounded cards. On small screens the nav collapses to an icon row and columns stack.

## Components
- Buttons: rectangular, essentially square corners (0-2px radius), padding 8px 24px, 14-16px text at weight 500. Primary is solid #EB1600 with white text; secondary is solid dark teal #1B3139 with white text, or white with dark text on dark bands. A cookie panel sits bottom-left with ghost "Manage" and filled accept/reject buttons.
- Navigation: thin white bar, wordmark left, utility icons (language, search) and a "Login" text link plus a primary button on the right; mega-menu dropdowns on hover; text dark teal.
- Cards: rounded 16px, white or translucent-on-dark, no visible border or a 1px #143D4A line on dark, with the large layered soft shadow on light.
- Chips/tags: 20px radius pills, translucent slate or light fill.
- Links: blue #016BC1 on light, coral or white on dark; underline-free until hover.
- Code/mono: DM Mono for labels and any snippets.
- Footer: dark teal with multi-column link lists in white and muted blue-grey.

## Motion
Subtle: opacity transitions about 0.3s with a standard ease (cubic-bezier 0.4, 0, 0.2, 1) on nav and menus; hover states change colour or opacity without large movement.

## Do / Don't
- Do use DM Sans at weight 500 for headlines; avoid heavy bold.
- Do tint body text and dark bands with teal (#1B3139), never pure black.
- Do reserve #EB1600 for the primary action and the occasional highlighted word.
- Do alternate white, warm cream and dark teal sections for rhythm.
- Do add small uppercase DM Mono eyebrow labels above section headings.
- Don't round buttons into pills; keep them nearly square while cards are 16px rounded.
- Don't use hard, dark shadows; stack several very soft low-opacity ones.
- Don't introduce extra accent hues beyond red-orange, link blue and muted teal-greys.
