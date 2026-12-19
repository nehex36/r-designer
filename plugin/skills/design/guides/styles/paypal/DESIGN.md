---
name: PayPal style notes
description: A clean, confident white-and-black payments look with heavy tightly-tracked headlines, fully pill-shaped buttons, big rounded media tiles and a deep navy and sky-blue accent used sparingly.
observed_from: https://www.paypal.com/il/home (redirected from https://www.paypal.com), https://www.paypal.com/us/business
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by PayPal. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# PayPal: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # main page background
  surface: "#F5F7FA"          # cards, light panels
  surface-warm: "#F1EFEA"     # occasional warm sand panel
  text: "#000000"             # body and headings (pure black)
  text-muted: "#686A6D"       # secondary labels
  text-muted-alpha: "rgba(0,0,0,0.63)"
  border: "rgba(0,0,0,0.10)"  # hairlines, faint dividers
  accent: "#000000"           # primary action is a black pill
  accent-hover: "#222222"     # assumed slightly lifted black
  brand-navy: "#002991"       # deep blue bands and feature blocks
  brand-blue: "#0070E0"       # links and highlights on white
  link-blue: "#0066F5"        # inline text links in content
  sky: "#60CDFF"              # light-blue highlight, eyebrow text and graphics on dark
  button-secondary-bg: "rgba(5,55,130,0.08)"   # tinted pale-blue pill
  inverse-bg: "#000000"       # full-bleed black sections and footer-like bands
  inverse-text: "#FFFFFF"
font:
  heading: "a proprietary geometric sans in black weight (900) -> free substitute: Montserrat 800 or Poppins 700"
  body: "a proprietary variable text sans -> free substitute: Inter or system-ui, Helvetica, Arial"
  fallback-heading: "Helvetica Neue, Arial (used on some localised pages, weight 700)"
  mono: "none observed"
type-scale-px: [9.6, 12, 14, 16, 18.5, 21, 24.5, 32, 37, 42.5, 49, 56.5, 64.5]
weights: [400, 500, 700, 900]
line-height: { body: 1.5, heading: 1.1 }
radius-px: { small: 8, medium: 16, large: 24, pill: 1000 }
spacing-px: [4, 8, 12, 16, 20, 32, 48]
max-content-width-px: 1024
shadow: { card: "none (flat; faint 0 0 17px rgba(0,0,0,0.01) stack at most)", popover: "4px 4px 28px 6px rgba(0,0,0,0.14)" }
```

## Feel
Open, airy and assured. Almost everything is black on white, and the personality comes from very heavy headlines with tight negative tracking, pill-shaped buttons and large, softly rounded image or video tiles. Colour is held back: deep navy and bright sky blue appear as feature bands and small highlights, never as the page default.

## Colour use
White covers most of the page, with alternating full-width black bands for emphasis and the occasional pale grey-blue or sand panel. Text is pure black on light and pure white on dark. Roughly 85-90% of visible text is black. The deep navy is reserved for hero blocks and promotional tiles; sky blue shows up as a bright accent on dark backgrounds (small eyebrow text, illustrations). Inline links on content pages are a vivid medium blue. Primary buttons are solid black on white and solid white on dark; secondary buttons are a faint blue-tinted translucent fill. No dark mode was observed.

## Type
Headlines use a black-weight (900) geometric sans, sized about 56px for the page title, 42px for section titles, 32px and 24px for sub-heads, with letter-spacing of about -3% of the font size and line-height near 1.1. Body copy is 16px regular at 1.5 line-height with a slight negative tracking (about -0.24px). Labels and button text are 16px bold. Small print is 12-14px. Headlines are sentence case, never all caps. Line length for body copy stays near 620-830px. On localised pages (for example right-to-left Hebrew) the headline falls back to a bold Helvetica-like face at 49px and 37px.

## Layout
Content is centred in a 1024px column for most blocks, with some wider 1200px-class media and an 822px narrow reading column; full-bleed colour bands run edge to edge. Sections have generous vertical padding (32-48px, doubled visually by tile margins). The first screen is a large headline with one or two pill buttons and a big rounded media tile or illustration beside or below it. Below, content alternates between text-and-image rows, card grids and full-width black or navy bands. On narrow screens columns collapse to a single stack and buttons go full width.

## Components
- Primary button: pill (radius 1000px), 48px tall, padding 12px 20px, 16px bold, black fill with white text (white fill and black text on dark bands).
- Secondary button: same pill shape, translucent navy tint (about 8% opacity) with black bold text; on dark backgrounds a grey translucent fill with white text.
- Text links: black in navigation, medium blue inside body content; underline appears on content links.
- Navigation: a slim bar about 40px tall in a pale tinted fill with plain black 16px links, each with about 10px 16px padding, and a pill call-to-action at the end.
- Cards and media tiles: flat, no border, no shadow, 24px corner radius (16px for smaller ones), filled with white, pale grey-blue, navy or imagery.
- Popovers and menus: the only noticeable shadow, a wide soft 28px blur at about 14% black.
- Badges and small chips: pills with the same tinted fill as secondary buttons.

## Motion
Buttons animate padding and margin with a springy 0.3s cubic-bezier(0.4, 1.2, 0.2, 1) curve, giving a slight expanding "bounce" on hover. Elsewhere transitions are minimal; media sections can autoplay video.

## Do / Don't
- Do keep pages mostly pure white and pure black; let blue appear only in bands, links and small accents.
- Do use black-weight, tightly tracked sentence-case headlines at large sizes.
- Do make every button a full pill about 48px tall with bold 16px label.
- Do round media tiles and cards at 24px and keep them flat, with no borders or drop shadows.
- Do use full-width black or navy bands to break up long white pages.
- Don't add gradients, outlines on cards or coloured shadows.
- Don't use more than one saturated blue per block; pair navy with sky blue only on dark backgrounds.
- Don't set headlines in all caps or in light weights.
