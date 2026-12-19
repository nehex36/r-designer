---
name: Dribbble style notes
description: A bright, airy white canvas with near-black navy ink, one hot-pink accent, pill-shaped controls and a friendly geometric sans, letting colourful design thumbnails supply the visual energy.
observed_from: https://dribbble.com ; https://dribbble.com/shots/popular
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Dribbble. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Dribbble: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"       # main page background
  surface: "#FAF9FB"          # soft panels, input fills, section tints
  surface-2: "#ECEBF0"        # chips, dividers fills, hover tint
  text: "#0D0C22"             # body and heading ink (very dark navy)
  text-strong: "#060318"      # nav links and emphasised UI text
  text-muted: "#524B63"       # secondary copy
  text-subtle: "#6E6D7A"      # meta, counts, captions
  border: "#E7E7E9"           # pill/ghost button outlines
  border-soft: "rgba(219,218,222,0.9)"  # filter buttons, inputs
  accent: "#EA4C89"           # hot pink: highlights, search button, icon ticks
  accent-hover: "#D63F7C"     # assumed slightly darker pink for hover
  primary-button: "#0D0C22"   # dark pill buttons with white text
  promo-tint: "#FDEEF4"       # pale pink announcement banner (approximate)
  overlay: "rgba(0,0,0,0.2)"  # scrims over imagery
font:
  heading: "Mona Sans (variable grotesque, semi-bold) -> free substitute: Inter or 'Plus Jakarta Sans'"
  body: "Mona Sans, Helvetica Neue, Helvetica, Arial -> free substitute: Inter, then system sans-serif"
  mono: "none observed"
type-scale-px: [9, 11, 12, 13, 14, 16, 18, 52]
weights: [400, 500, 600, 700]
line-height: { body: 1.75 (28px on 16px), heading: 1.2 (62px on 52px), ui-small: 1.4 }
radius-px: { small: 4, medium: 8, large: 12, pill: 9999, circle: "50%" }
spacing-px: [4, 6, 8, 10, 12, 16, 24, 32, 36, 40]
max-content-width-px: 1200   # text sections; image grid containers reach about 1650
shadow: { card: "0 4px 4px rgba(6,3,24,0.01)", popover: "0 12px 20px rgba(123,123,198,0.25), 0 2px 3px rgba(0,0,0,0.08)" }
```

## Feel
Clean, optimistic and gallery-like. Almost everything is white with navy-black text, so the portfolio thumbnails and a single pink accent carry the colour. Controls are rounded to the extreme (pills and circles), which gives the product a soft, approachable, creative-community tone rather than a corporate one. Large friendly headlines with one phrase picked out in pink are the signature move.

## Colour use
White covers roughly 90% of the surface, with very pale lavender-grey (#FAF9FB, #ECEBF0) for inputs, chips and tinted bands. Text is almost always #0D0C22, with two purple-tinted greys for secondary and meta text. Pink (#EA4C89) is used sparingly: a highlighted word in the hero headline, tick icons, the round search button, active indicators, and counters. A pale pink banner announces promotions. Primary buttons are solid dark navy with white labels, not pink. Only a light theme was observed on the public pages.

## Type
One sans family throughout. The hero headline is about 52px, weight 600, line-height about 1.2, set sentence case with no letter-spacing change, wrapped to two or three lines with the key phrase in pink. Section and filter headings run 15-16px bold. Navigation items are 14-18px at weights 400-700 (top-level items bolder). Body copy is 16px/28px; UI labels and metadata sit at 12-14px, weights 500-600. Buttons use 12-14px semi-bold or bold. Text is not uppercased except tiny tab-like labels.

## Layout
Centred column about 1200px wide on marketing blocks, wider (up to about 1650px) for the thumbnail wall. Inner padding of roughly 32-40px on desktop. The first screen stacks: slim top bar (menu icon, script-style wordmark, Sign up text link, dark Log in pill), a full-width pink promo banner with its own small pill button and close icon, a small segmented toggle, the big headline, a tick-list of three benefits, a dark pill CTA, then a tabbed search bar. Browse pages use a filter row followed by a multi-column grid of 4:3 thumbnails (about 286x214 at 1024px wide) with small avatar-plus-name meta rows beneath. Gaps between items are 12-16px, section gaps 32-36px. Layout collapses to fewer columns on narrow screens.

## Components
- Primary button: dark navy fill, white 14px semi-bold text, fully rounded pill, 40-48px tall, 20-24px horizontal padding, 1px border matching the fill.
- Secondary/ghost button: white fill, navy bold 12px text, pill, 32px tall, 1px light-grey border.
- Icon buttons: white circles about 35-40px with a thin grey border and a barely visible shadow; the search submit is a pink filled circle with a white icon.
- Filter dropdown buttons: white, 8px radius, 35px tall, 12px medium text, extra right padding for a chevron, thin soft border.
- Inputs: very light grey fill, 12px radius, 14px text, large left padding (about 24px) for icons; a long rounded search field with a trailing round pink button.
- Tabs and category chips: small rounded pills with an icon plus label; the active one gets a light tint.
- Cards: images with square or lightly rounded corners, no heavy borders or shadows; metadata sits below in small grey text.
- Navigation: links in near-black, no underline, generous vertical padding (about 16px); mega-menu style grouping for Explore and Hire Talent.
- Avatars: perfect circles.

## Motion
Quick colour/background transitions on buttons (about 0.05s with a sharp ease). Icon buttons, filter buttons and nav items use a springy overshoot curve (cubic-bezier(0.34,1.56,0.64,1), 0.2-0.3s), producing a slight bounce on hover or open. Inputs ease outline and shadow over 0.2s.

## Do / Don't
- Do keep pages white with navy-black text; let imagery supply colour.
- Do use pink only for one highlighted phrase, small icons and a single focal action.
- Do make buttons and search fields full pills; use 8-12px radius only for dropdowns and inputs.
- Do use a friendly geometric sans, sentence case, semi-bold headlines around 52px.
- Do use thin pale borders instead of shadows to separate controls.
- Don't use pink for large fills or body text, and don't make primary buttons pink.
- Don't add heavy shadows, dark sections or sharp-cornered buttons.
- Don't crowd cards: keep thumbnails consistent in ratio with quiet grey meta text.
