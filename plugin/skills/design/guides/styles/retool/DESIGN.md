---
name: Retool style notes
description: A dark, cinematic enterprise-software look with warm off-white type on near-black, light-weight oversized headlines, soft atmospheric gradient backdrops and pill-shaped cream call-to-action buttons.
observed_from: https://retool.com, https://retool.com/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Retool. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Retool: style notes

## Tokens

```yaml
color:
  background: "#151515"        # main page background (near-black)
  background-deep: "#0E0E0E"   # deeper panels on the pricing page
  surface: "#242424"           # cards, panels, input shells (dark charcoal)
  text: "#E9EBDF"              # body and headline text (warm off-white, slight green-yellow cast)
  text-muted: "#CBCCC4"        # secondary text; also text at 60% opacity of the main text colour
  text-faint: "rgba(233,235,223,0.4)"   # placeholders, tertiary labels
  border: "rgba(233,235,223,0.12)"      # hairline borders on dark surfaces
  accent: "#E9EBDF"            # primary buttons are the cream text colour filled, with dark text
  accent-hover: "#F7F8F4"      # lighter cream
  on-accent: "#151515"         # text on cream buttons
  light-surface: "#F7F8F4"     # light cards / inverted sections
  light-chip: "#D9D9D9"        # pale grey chips in the hero prompt area
  info-blue: "#518DD2"         # small blue send / highlight accents
  scrim: "rgba(0,0,0,0.6)"     # translucent black layers over imagery
font:
  heading: "custom grotesque sans (saans-like) -> free substitute: Inter Tight or Hanken Grotesk, weight 300"
  body: "same custom sans for marketing copy; UI chrome uses the system sans stack -> free substitute: Inter / system-ui"
  mono: "none observed; use ui-monospace / JetBrains Mono if needed"
type-scale-px: [10.4, 12, 14, 16, 18, 20, 40, 52, 64]
weights: [300, 380, 400]
line-height: { body: 1.5, heading: 1.05 }
radius-px: { small: 4, medium: 8, large: 16, pill: 9999 }
spacing-px: [4, 6, 8, 12, 20, 24, 28]
max-content-width-px: 1440
shadow: { card: "0 1px 2px rgba(0,0,0,0.12), 0 0 0 0.5px #000", popover: "none observed; depth comes from borders and translucency" }
```

## Feel
Quiet, premium and slightly cinematic: a near-black canvas, warm cream type, and a framed hero panel that glows with a blurred blue-to-rust gradient. Headlines are huge but set in a light weight with tight tracking, so the page feels confident rather than loud. Everything is restrained: one cream accent, hairline borders, almost no shadows.

## Colour use
Dark mode dominates: about 95 percent of the page is the near-black background with cream text. Surfaces step up only slightly to a charcoal for cards and input shells. The cream tone is the single action colour (filled buttons, key text); muted text is the same cream at lower opacity rather than a separate grey. Light cards (very pale warm white) and pale grey chips appear as inversions inside the hero. Blue appears only as tiny functional accents, while the warm and cool gradient glows live in background imagery, not in UI chrome.

## Type
Hero headline around 64px, section headings 40px, card titles 20px; all light weight (300 to 380) with negative letter-spacing (about -0.02em at large sizes, -0.01em at 20px) and line-height near 1.05. Body copy is small, 14 to 16px, with light weight, 1.5 line-height and slightly positive tracking at 14px. Buttons and chips are tiny (12px). Sentence case throughout, short line lengths, centred hero text.

## Layout
Content sits inside a 1440px wide frame with a narrower (about 950px) column for centred copy. The first screen is a rounded, bordered stage: a thin announcement strip on top, a floating nav, then a centred headline, a pill tag, a large prompt box and two small secondary chips, with a video pill at the bottom. Sections stack with generous vertical space and centred headings. Pricing is a row of dark plan cards with large light headings. Mobile collapses the nav and stacks the cards.

## Components
- Primary button: cream fill, near-black text, fully rounded pill, 0 20px horizontal padding, 12px text.
- Secondary button: transparent or translucent black with a 1px cream hairline border, pill shape, cream text.
- Chips and tool buttons: 8 to 12px radius, light grey fill with 60 percent dark text and a faint border.
- Nav: transparent over the hero, small cream links with tiny chevrons, sign-in as plain text, a bordered "book a demo" pill and a filled cream pill.
- Prompt box: charcoal panel, 12 to 16px radius, hairline border, blue circular send button.
- Cards: charcoal or deeper black fill, 1px low-opacity cream border, 4 to 16px radius, no shadow.
- Badges: small gradient-edged pill with tiny uppercase-free label.
- Footer and forms: not examined in depth.

## Motion
Nav and overlay elements fade with a 0.4s ease-out cubic (0.72, 0, 0.12, 1). The hero has an ambient background video and gradient glow; a pause control is provided. Other transitions are generic "all" with default timing.

## Do / Don't
- Do use near-black backgrounds with warm cream text instead of pure white.
- Do keep headlines light (300) and tightly tracked at very large sizes.
- Do make the single primary action a cream pill; keep secondary actions outlined with hairlines.
- Do express muted text with opacity of the cream colour.
- Do use 1px 12 percent borders to separate surfaces instead of shadows.
- Don't add saturated brand colours to buttons; keep colour in imagery and small functional accents.
- Don't use bold headings or uppercase labels.
- Don't use hard square corners on actions; pills for buttons, 8 to 16px for panels.
