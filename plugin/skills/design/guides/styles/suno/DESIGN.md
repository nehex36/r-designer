---
name: Suno style notes
description: A near-black, immersive music-creation stage with warm off-white type, pill-shaped controls, glass-like translucent chips and a glowing pink-orange call to action, mixing a clean grotesque with an airy editorial serif for section titles.
observed_from: https://suno.com, https://suno.com/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Suno. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Suno: style notes

## Tokens

```yaml
color:
  background: "#000000"        # page canvas, true black
  surface: "#1C1C1F"           # raised panels, player controls
  surface-alt: "#252529"       # secondary raised elements
  surface-glass: "rgba(255,255,255,0.04)"  # pricing cards, with 1px rgba(255,255,255,0.10) border
  chip: "rgba(255,255,255,0.12)"           # suggestion pills over dark imagery
  scrim: "rgba(0,0,0,0.4)"     # overlays; modal veils up to 0.6
  text: "#F7F4EF"              # warm off-white, main text
  text-strong: "#FCFBF9"       # nav/login, near-white
  text-soft: "rgba(247,244,239,0.85)"  # secondary body
  text-muted: "#A3A3A3"
  text-muted-2: "#C2C2C1"
  border: "rgba(255,255,255,0.10)"
  accent: "#F7F4EF"            # primary button fill (cream) with ink text #101012
  accent-ink: "#101012"
  accent-hover: "#FFFFFF"
  glow-pink: "#FD7EBA"         # gradient end, glowing CTA
  glow-orange: "#FF8A3D"       # approximate warm end of the CTA glow
  glow-blue: "#9AD8E3"         # cool pastel used in conic highlights on premium plans
  success-tint: "rgba(34,197,94,0.15)"
font:
  heading: "Neue Montreal (grotesque sans) -> free substitute: Inter Tight or 'Hanken Grotesk'"
  display-serif: "Editorial New (light serif) -> free substitute: Newsreader Light or 'Cormorant Garamond' Light"
  body: "Neue Montreal / Neue Montreal Book -> free substitute: Inter or system-ui"
  mono: "none observed"
type-scale-px: [12, 14, 15, 16, 18, 24, 40, 48, 64]
weights: [300, 400, 500, 600]
line-height: { body: 1.5-1.55, heading: 1.05-1.2 }
radius-px: { small: 4, medium: 12, large: 24, pill: 9999 }
spacing-px: [4, 6, 8, 12, 16, 20, 24, 32, 48, 64]
max-content-width-px: 1240
shadow: { card: "none (separation via translucent fills and hairlines)", popover: "soft large dark drop shadow over scrim" }
```

## Feel
A dark stage where the content (cover art, tracks, a prompt box) is the colour. Interface chrome is almost invisible: translucent pills, hairline borders and warm cream text. One luminous pink-to-orange glow on the main call to action is the only saturated moment. Serif display headings add an editorial, slightly musical elegance against the otherwise neutral sans.

## Colour use
Pure black fills the page; about nine in ten visible elements have no background at all and simply show it. Text is warm cream (#F7F4EF) almost everywhere, with a lighter-alpha cream for secondary lines and neutral grey for metadata and captions. Raised elements use charcoal (#1C1C1F, #252529) or a 4-12 percent white wash. Colour comes from artwork and from a glowing gradient on the hero button (pink into orange); premium pricing tiers borrow pastel conic gradients (cream to pink, pale cyan to white) as glowing ring or button backgrounds. Dark only; no light theme was seen.

## Type
Hero heading is about 64px, medium weight, tight tracking (about -0.03em) and line-height near 1.05, centred. Section titles switch to a light serif at 40-48px with mild negative tracking (-0.02em), set in sentence case. Card and page sub-headings are 24px semibold sans; interface text is 14-16px, with 15px medium for nav and buttons, and 12px for small meta. Track titles are 18px medium. No all-caps labels except the wordmark. Lines stay short; paragraphs rarely exceed about 60 characters.

## Layout
Centred hero with generous top space: headline, a horizontally scrolling row of idea chips with small round arrow buttons at each end, then a large rounded prompt composer and a glowing "start" button. Below, full-width carousels of track cards with section titles in serif at left and circular prev/next arrows at right. Content spans roughly 1240px with generous side margins; pricing shows three to four equal glass cards in a row, 343px wide, 24px radius, 20px padding. Top bar is a slim row: wordmark at left, text nav centred-left, login (ghost) and a cream pill button at right. On narrow screens cards stack and carousels keep swiping.

## Components
- Primary button: cream fill #F7F4EF, ink text, fully round pill, 8px 16px (or 40px high, 16px side padding), 14-15px medium. Hover brightens toward white.
- Ghost button: transparent, cream text, pill shape; nav items are 6px 12px pills that gain a faint wash on hover.
- Hero CTA: pill with pink-to-orange gradient and an outer glow, small music icon, white text.
- Chips: 12 percent white fill, pill radius, icon at left (12px pad) and 16px at right, 15px medium text.
- Round icon buttons: 28-36px circles on #1C1C1F.
- Cards: glass fill 4 percent white, 1px hairline at 10 percent white, radius 24, 20px padding; featured tiers get a gradient halo or tinted fill.
- Track tiles: square artwork with small radius (12) and play overlay, title 18px, meta 14px muted.
- Prompt composer: dark translucent block, radius about 20, placeholder text in muted cream, small icon buttons inside.
- Modal sign-in: centred panel on 0.4-0.6 black scrim, stacked pill provider buttons.
- FAQ: plain rows with 16px text, divided by hairlines, about 60px high.

## Motion
Very quick state changes (75ms on most hover/colour transitions), 150-300ms for panel and chip effects, and slow 3s loops on glowing or rotating gradient elements. Carousels slide smoothly; nothing bounces.

## Do / Don't
- Do keep the canvas pure black and let artwork supply colour.
- Do use warm cream (#F7F4EF) for text instead of pure white.
- Do make every interactive control a pill (fully rounded); reserve 12-24px radii for cards and tiles.
- Do use the light serif only for large section titles; keep UI text in the sans.
- Do reserve the pink-orange glow for the single main action on screen.
- Don't add drop shadows to cards; use translucent fills and 10 percent white hairlines.
- Don't use saturated flat colour fills for large areas or add a light theme.
- Don't use bold weights above 600 or uppercase tracking-heavy labels.
