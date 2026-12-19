---
name: Algolia style notes
description: A confident, dark-navy developer-platform look with big tight geometric headlines, an electric royal-blue accent, and clean white card sections underneath.
observed_from: https://www.algolia.com/ , https://www.algolia.com/doc/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Algolia. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Algolia: style notes

## Tokens

```yaml
color:
  background: "#F6F6F6"        # body canvas behind light sections
  background-dark: "#000033"   # deep navy hero / header / dark sections
  background-dark-alt: "#06133D" # slightly bluer navy, first hero band
  surface: "#FFFFFF"           # cards, panels, popovers
  surface-glass: "rgba(255,255,255,0.15-0.28)"  # translucent chips on dark
  text: "#23263B"              # headings on light (ink navy)
  text-body: "#000000"         # default body text
  text-secondary: "#374151"    # grey-slate body copy
  text-muted: "#717377"        # docs secondary / placeholders
  text-on-dark: "#FFFFFF"      # also rgba(255,255,255,0.9) for body on dark
  border: "#E5E7EB"            # default hairline (applied almost everywhere, mostly invisible)
  border-strong: "rgba(15,17,40,0.3)"
  accent: "#003DFF"            # electric blue: primary action, links, key highlights
  accent-hover: "#3970FF"      # lighter blue seen in docs
  accent-alt: "#2563EB"        # utility blue for inline links
  ink-dark: "#2A2C46"          # alternate deep text / chip text
  overlay-ink: "rgba(15,17,40,0.06)"  # faint tint for subtle fills
font:
  heading: "Sora -> free substitute: Sora (Google Fonts), fallback Plus Jakarta Sans / system-ui"
  body: "Inter -> free substitute: Inter (Google Fonts), fallback system-ui"
  mono: "not prominent on the pages visited; use ui-monospace / JetBrains Mono for code"
type-scale-px: [12, 13, 14, 16, 18, 21, 30, 34, 52]
weights: [400, 500, 600, 700, 800]
line-height: { body: 1.5, heading: 1.05-1.2 }
radius-px: { small: 2, medium: 8, large: 16, pill: 9999 }
spacing-px: [6, 8, 12, 14, 16, 24, 64]
max-content-width-px: 1100   # approx; hero content measured near 1010 at a 1024 viewport
shadow: { card: "none (flat) or 0 0 0 1px hairline", popover: "0 24px 48px -12px rgba(15,17,40,0.18), plus a softer second layer at 0.12" }
```

## Feel
Technical but polished: a near-black navy stage with very large, tightly tracked geometric headlines in white, then a switch to airy white and pale-grey content blocks. The single saturated blue keeps it feeling like a product for engineers rather than a consumer brand. Docs pages are quieter and neutral, with soft grey ink and rounded translucent controls.

## Colour use
Marketing pages alternate between deep navy bands (about two thirds of the first screens) and light sections on a pale grey canvas with white cards. Text on navy is pure white or 90% white; text on light is ink navy for headings and slate/black for body. Blue (#003DFF) is reserved for actions, links and small emphasis, and is never used as a large fill beside the navy. A hairline grey (#E5E7EB) is declared on nearly every element but only shows on cards and dividers. Docs run on a near-neutral palette (greys from #27282D to #A0A1A6) with the lighter blue (#3970FF) for links; the docs hero is also dark.

## Type
Display and section headings use a rounded geometric sans (Sora) in bold: hero around 52px with very tight negative tracking (about -4px at hero size on the home page, -1px on 52px section titles, -0.34px at 34px) and line-height barely above 1. Card titles use the same family at about 21px, weight 600. Body, nav, labels and small UI use Inter at 16px/24px, with 12-14px for chips and metadata at weights 500-700. Small section labels ("eyebrow" headings) are 12-18px bold Inter. Sentence case throughout; no uppercase transforms on buttons.

## Layout
Content sits in a centred column of roughly 1000-1100px. Hero is a full-width navy band with a large left-aligned headline, short supporting line and two buttons, followed by a second navy band with about 64px of vertical padding, then light sections. Cards are 8px-radius white panels with 24px padding in even grids. Docs use a compact header with a search field and "Log in" button, a large dark hero heading (30px, weight 800) and index sections of small bold group labels with link lists. Layout collapses to a single column on narrow widths.

## Components
- Primary button: blue fill (#003DFF), white text, 8px radius, about 16px horizontal padding, weight 500-600, no uppercase.
- Secondary button on dark: transparent with a 2px white outline, white text, 8px radius.
- Ghost/text button on dark: white text, no border, same radius.
- Chips/pills: fully rounded (9999px), white or translucent white fill, 13px text weight 500, padding about 6px by 14px; used for "AI" style tags.
- Cards: white, 8px radius (16px for larger feature/popover panels), 24px padding, flat with hairline or soft large-blur shadow when floating.
- Docs search field: 8px radius, faint tinted fill (about 3% ink), muted placeholder text, keyboard hint badge on the right; "Log in" is a tinted neutral button with 8px radius and weight 500.
- Inputs: 14px text, generous padding (10px 14px), no heavy borders.
- Navigation: dark navy top bar with white text at regular weight, dropdown mega-menus on white with headings in bold ink navy.
- Cookie/consent panel: small white panel with 2px-radius blue text buttons (compact, 13px, weight 600).

## Motion
Elements declare a blanket "all" transition, so hover colour changes are quick and subtle with no dramatic movement. Nothing flashy was observed beyond standard hover fades and menu reveals.

## Do / Don't
- Do pair a deep navy stage with white headline text and a single electric blue accent.
- Do set big headings in a geometric sans with tight negative tracking and near-1 line-height.
- Do keep corner radii at 8px for buttons and cards, 16px only for floating panels, full pills for tags.
- Do keep body copy in a neutral sans at 16/24 and sentence case everywhere.
- Do alternate dark bands with light sections on a pale grey canvas, using white cards.
- Don't flood sections with blue; use it for actions and links only.
- Don't add heavy borders or drop shadows to everyday cards; reserve large soft shadows for popovers.
- Don't use uppercase, wide-tracked labels or decorative serif fonts.
