---
name: Docker style notes
description: A calm, warm-paper marketing look with a near-black hero, one electric indigo-blue action colour, tight light-weight geometric headlines and small, squarish 3px-radius controls.
observed_from: https://www.docker.com/ ; https://www.docker.com/products/docker-desktop/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Docker. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Docker: style notes

## Tokens

```yaml
color:
  background: "#FFFDFA"      # main page background, a warm off-white (most-used fill)
  surface: "#F5F2EE"         # cards, panels, alternating sections (warm light grey)
  surface-dark: "#101010"    # hero and dark bands, near-black
  surface-dark-2: "#1D1D1D"  # raised elements on dark, inset rings
  text: "#101010"            # headings and strong text
  text-body: "oklch(0.38 0.01 260)"   # paragraphs, approx #4A4F58 cool grey
  text-muted: "#6B6B6B"      # captions, meta
  text-on-dark: "#FFFDFA"    # text over dark bands
  border: "rgba(16,16,16,0.18)"       # 1px hairlines on light
  border-on-dark: "rgba(255,253,250,0.36)"
  accent: "#475BFF"          # primary button fill, links, highlights
  accent-hover: "#3A4BE0"    # assumed slightly darker step (not measured)
  accent-soft: "#ADB6FF"     # accent tint used on dark backgrounds
  disabled-grey: "#D9D9D9"   # inactive fills and dividers
font:
  heading: "GT Planar -> free substitute: Space Grotesk (or Manrope)"
  body: "GT Standard -> free substitute: Inter (fallbacks Helvetica, Arial)"
  mono: "small monospace caps for labels -> free substitute: JetBrains Mono"
type-scale-px: [11, 12, 14, 16, 17, 24, 26, 33, 37, 51, 77]
weights: [400, 500, 600, 700]
line-height: { body: 1.5 (17px text at about 1.7), heading: 1.04-1.15 }
radius-px: { small: 3, medium: 3, large: 3, pill: 0 }
spacing-px: [4, 5, 10, 12, 16, 24, 40]
max-content-width-px: 1424
shadow: { card: "0 1px 2px rgba(16,16,16,0.18)", popover: "0 4px 16px rgba(16,16,16,0.06)" }
```

## Feel
Quiet, confident and engineered. A warm cream page and near-black hero give it an editorial, paper-and-ink tone rather than a typical cold tech blue, and a single saturated indigo-blue is used sparingly for action. Headlines are large, light-weight and tightly tracked; corners are almost square. The hero often pairs a bright first line with a dimmed second line of the same sentence for emphasis.

## Colour use
Roughly 70% of surfaces are the warm off-white, with the lighter beige for cards and alternate bands and near-black for the hero, footer and feature bands. Indigo-blue is reserved for the primary button, text links and small highlights; its pale tint appears only on dark areas. Text is almost black for headings and a cool mid-grey for paragraphs. Hairline borders at about 18% black separate cards instead of heavy shadows. The home first screen is dark; inner product pages are light.

## Type
Headings use a geometric grotesque at regular weight (400), not bold, with negative letter-spacing of about -3% of the size (h1 51px with -1.5px, h2 33px with -0.8px, h3 26px with -0.5px). Line-height on headings is very tight (about 1.04 to 1.12). Body copy is a neutral humanist sans at 16-17px with generous 1.5-1.7 leading. Small eyebrow labels are 11px, weight 500, slightly positively tracked (about 0.04em), often uppercase. Small headings in utility areas use 14px at 600. Keep paragraphs to roughly 540px wide.

## Layout
Content sits in a wide container up to about 1424px with 40px side padding. The header is a floating rounded bar inset from the top edge, translucent dark on the hero, with the logo left and "Sign in" (outlined) and a blue primary button right. The first screen is a large left-aligned headline, one sentence of support, a blue primary button next to a small uppercase text link with an arrow, and a faint animated node field on the right. Sections alternate between cream, beige and black with generous vertical rhythm; feature cards sit in 3-up grids of about 343px columns that stack on mobile.

## Components
- Primary button: fill #475BFF, white text, 14px/400, padding 10px 12px, 3px radius, 1px border in the same blue.
- Secondary button: translucent cream fill (72%) with dark text and 1px hairline border on light; on dark, translucent near-black with cream text and a 36% cream border.
- Text link: accent blue, 16px, colour transition 0.18s; small uppercase "see plans"-style links with a trailing arrow.
- Cards: beige #F5F2EE, 1px hairline border, 0-3px radius, no or very faint shadow; adjacent cards often share borders like a grid.
- Pricing "Choose plan" buttons alternate between filled blue (featured) and outlined (others).
- Inset shadows: a 1px light line at the bottom of dark buttons and a 2px dark ring for focus/selected states.
- Cookie banner: cream panel with three full-width blue-outlined buttons.

## Motion
Subtle. Colour transitions of about 0.18s on links; scroll reveals use opacity and translate over 0.7s with an ease-out cubic-bezier(0.2, 0.7, 0.2, 1). The hero has a slow ambient field of small labelled nodes.

## Do / Don't
- Do use warm off-white (#FFFDFA) as the base, not pure white.
- Do keep one accent blue for primary actions and links only.
- Do set headlines at weight 400 with tight negative tracking.
- Do keep corners at about 3px and borders as 1px low-opacity hairlines.
- Do alternate cream, beige and near-black bands for rhythm.
- Don't use heavy drop shadows, gradients on buttons or large rounded pills.
- Don't use bold display headings or more than one saturated colour.
- Don't fill paragraphs with pure black; use the cool mid-grey.
