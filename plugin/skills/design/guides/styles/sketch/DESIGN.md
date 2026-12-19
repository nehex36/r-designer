---
name: Sketch style notes
description: A calm, light, editorial look pairing a large high-contrast serif headline with a clean grotesque UI face, near-black pill buttons and soft pastel gradient washes.
observed_from: https://www.sketch.com, https://www.sketch.com/pricing/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Sketch. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Sketch: style notes

## Tokens

```yaml
color:
  background: "#F5F5F5"        # main page background, very light warm-neutral grey
  surface: "#FFFFFF"           # cards, panels (often at ~90% opacity over gradients)
  surface-subtle: "rgba(0,0,0,0.04)"  # chips, quiet fills
  text: "#212123"              # body and headings, soft near-black
  text-muted: "rgba(0,0,0,0.64)"   # secondary copy (also 0.7 for footer/nav-adjacent text)
  text-faint: "rgba(0,0,0,0.32)"   # disclaimers, tertiary notes
  border: "rgba(0,0,0,0.08)"   # hairlines; outline buttons use solid #000 1px
  accent: "#151515"            # main action colour: near-black pill button
  accent-hover: "#000000"
  on-accent: "#FFFFFF"
  glow-orange: "rgba(255,120,67,0.2)"  # warm tint behind badges/highlights
  dark-section: "#151515"      # occasional dark bands
  focus-ring: gradient of pink/violet around the primary button
font:
  heading: "Reckless (editorial serif), weight 500 -> free substitute: Fraunces or Newsreader (Google Fonts), weight 500"
  body: "Inter / InterVariable -> free substitute: Inter (Google Fonts)"
  mono: "none observed -> ui-monospace if needed"
type-scale-px: [12, 13, 14, 15, 16, 20, 32, 44, 48, 56, 76]
weights: [400, 500, 600]
line-height: { body: 1.4 (28px on 20px lead), heading: 1.0 to 1.1 }
radius-px: { small: 8, medium: 12, large: 24, pill: 9999 }
spacing-px: [4, 6, 8, 12, 16, 20, 24, 32, 40]
max-content-width-px: 1200
shadow: { card: "0 1px 3px rgba(0,0,0,0.2)", popover: "layered soft shadow, tinted plum at ~20% (0 0 1px plus long blurred drops)" }
```

## Feel
Quiet and editorial. A big, tightly set serif headline sits on an airy pale canvas, washed with lilac and pink gradients, while the interface itself uses a neutral sans. Everything reads as a craft tool made by designers: restrained colour, generous space, soft glass-like panels, and a single dark pill as the call to action.

## Colour use
Roughly 90% of the page is the pale grey background with near-black text; colour appears only as gradient washes (lilac, pink, peach) behind hero and product imagery, and as a faint orange tint on small highlights. The only strong fill is the near-black pill button. Dark bands (#151515) are used sparingly for contrast sections. A light theme is the default; no dark toggle was observed.

## Type
Headlines use the serif at medium weight with negative tracking (-1.5px at 76px, -1px at 44-48px, -0.5px at 32px) and line-height nearly equal to size, giving dense, tight blocks. Sizes step 76 (hero), 56/48 (section), 44, 32, then sans 20 for lead paragraphs and card titles (600), 16 body, 14-15 for nav, labels and captions. Sentence case throughout, no uppercase labels. Lead copy is kept to short columns (about 570-600px).

## Layout
Content is centred in a 1200px container with 24px page padding. The first screen is a two-column split: giant serif headline left, short sans paragraph plus the primary button and a faint requirement note right, with a product screenshot rising from the bottom edge. Sections are separated by large vertical gaps; grids use 16-40px gaps (24 and 32 most common). On narrow screens columns stack and headlines scale down (hero 76px drops towards 44px).

## Components
- Primary button: fill #151515, white text 600, radius 24px (pill), padding about 11px 24px (16px size) or 9px 16px (14px size); a subtle inset white highlight and inner shadow give it a slightly glossy, tactile feel; may carry a small download icon.
- Secondary button: transparent with 1px solid black border, same 24px radius.
- Nav: transparent bar on the page background, 16px items with small chevrons for dropdowns, "Sign in" as plain text, one primary pill at the right. Links are dark and unadorned.
- Cards: white at ~90% opacity, radius 20-28px, generous padding (about 28px), very soft layered shadows with a faint plum tint; a few quieter tiles use rgba(0,0,0,0.016) fill with 8px radius.
- Badges/chips: pill or 12px radius, rgba(0,0,0,0.04-0.08) or faint orange fill.
- Footer: transparent on the page background, text at ~70% black, multi-column link lists.

## Motion
Short, understated transitions: 125-250ms on hover and colour changes, occasional 400ms for larger reveals. Nothing bouncy.

## Do / Don't
- Do pair a tight medium-weight serif for headlines with a neutral sans for everything else.
- Do keep the page background pale grey and text soft near-black (#212123), not pure black.
- Do use a single near-black pill as the primary action; one per view.
- Do round big containers generously (20-28px) and keep shadows faint and layered.
- Do use pastel lilac/pink gradient washes behind imagery rather than saturated fills.
- Don't use uppercase labels, heavy borders, or bright saturated accent colours.
- Don't set headlines with loose tracking or tall line-height.
- Don't use sharp-cornered buttons or hard drop shadows.
