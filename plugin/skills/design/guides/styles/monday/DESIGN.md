---
name: monday.com style notes
description: A bright, friendly, rounded work-platform look with a light Poppins-set interface, very large airy headlines, pill-shaped controls and a periwinkle-violet accent that blends into warm gradients.
observed_from: https://monday.com, https://monday.com/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by monday.com. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# monday.com: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"       # main page background (about 70% of filled surfaces)
  surface: "#F3F4F5"          # chips, soft panels, inactive pills
  surface-tint: "#D9D7FF"     # active chip / selected pill fill (pale lavender)
  text: "#000000"             # headlines and most body text on marketing pages
  text-secondary: "#333333"   # body copy on product/pricing pages
  text-muted: "#585965"       # captions, fine print, secondary copy
  text-muted-alt: "#676879"   # small labels
  border: "#E6E7EA"           # hairlines (about 70% alpha), card edges
  border-strong: "#B6B9CE"    # inputs, outlined chips
  accent: "#6161FF"           # main action colour, periwinkle violet
  accent-hover: "#5050E0"     # assumed slightly darker step (hover not measured)
  accent-violet: "#9450FD"    # gradient end / highlighted text
  navy: "#181B34"             # dark sections and footer
  link-blue: "#0073EA"        # pricing-page buttons and links
  success: "#00854D"          # green buttons/badges tied to a plan tier
  pink-tint: "#F4CDFF"        # decorative gradient pastel
font:
  heading: "Poppins -> free substitute: Poppins (Google Fonts), fallback Arial/sans-serif"
  body: "Poppins -> free substitute: Poppins (Google Fonts), fallback Arial/sans-serif"
  mono: "none observed"
type-scale-px: [12, 13, 14, 16, 18, 20, 24, 28, 44, 56, 64, 72, 96]
weights: [300, 400, 700]
line-height: { body: 1.25-1.5, heading: 1.0-1.2 }
radius-px: { small: 4, medium: 16, large: 24, pill: 40 }   # chips 32, big hero pills 160+, circles 50%
spacing-px: [4, 8, 12, 16, 24, 32, 48, 64, 96]
max-content-width-px: 1275
shadow: { card: "0 1.5px 8px rgba(0,0,0,0.10)", popover: "0 20px 40px rgba(0,0,0,0.10)" }
```

## Feel
Open, optimistic and soft. Huge, light-weight Poppins headlines sit on pure white, controls are fully rounded pills, and the only saturated moments are a periwinkle-violet accent and gradient washes behind product imagery. It reads as approachable software rather than a technical tool.

## Colour use
White dominates; grey `#F3F4F5` is used for quiet chips and panels. Text is nearly always black on the home page and charcoal on the pricing page, with two greys for supporting copy. The violet accent appears on primary buttons, selected chips (as violet text on lavender) and gradient highlights that run from blue-violet toward orange/pink in the main call to action. Navy is reserved for a few dark bands. Pricing pages add a tier palette of blue and green buttons. No dark mode was observed.

## Type
Single family throughout. Headlines are regular weight (400) at very large sizes (56 to 96px) with tight negative letter-spacing (about -3% of size) and line height near 1.0 to 1.2. Pricing-page headings drop to 44px bold and 22px light. Body is 16px at 400, small labels 13 to 14px, sometimes light (300). Sentence case everywhere, no uppercase labels. Lines are kept short; hero copy wraps within roughly half the width.

## Layout
Content is centred at about 1200 to 1275px with generous side gutters. The first screen is split: left column holds a big headline, a short paragraph, a row of audience chips, the primary button and a reassurance line; the right column holds a product screenshot floating over a gradient. Sections are separated by large vertical gaps (64 to 96px+) rather than rules. A slim top bar has a short right-aligned link and a menu icon on narrow widths; a cookie banner floats bottom-left. Cards stack to one column on mobile.

## Components
- Primary button: filled `#6161FF` (home page uses a violet-to-orange gradient), white 16px text, fully rounded (about 40px), height 42 to 49px, padding 12px or 16/24px, often with a small arrow icon.
- Chips: pill (32px radius), 8px 12px padding, 14px text, grey fill; selected one is lavender with violet text, 1px near-white border.
- Cards and panels: 24px radius (most common), white or pale grey, soft 8px blur shadow, 1px light border.
- Avatars and icon holders: perfect circles.
- Pricing buttons: same pill shape, 13px light text, colour varies by plan (blue or green).
- Links: inherit text colour, no heavy underline styling observed; transitions around 0.25s.
- Footer and dark bands: navy `#181B34` with white text.

## Motion
Transitions are short (about 0.25s) on colour and opacity; elements use `all` transitions by default. Hero imagery appears animated, with gentle product-UI movement rather than heavy page effects.

## Do / Don't
- Do use Poppins at light-to-regular weights for large headlines with tight tracking.
- Do make every button and chip a pill; use 24px radius for cards.
- Do keep pages mostly white and let one violet accent carry actions.
- Do use soft, low-opacity shadows (10% black, wide blur).
- Do leave big vertical whitespace between sections.
- Don't use sharp corners, heavy borders or uppercase micro-labels.
- Don't introduce dark backgrounds beyond occasional navy bands.
- Don't set long headlines in bold; reserve 700 for compact page titles.
