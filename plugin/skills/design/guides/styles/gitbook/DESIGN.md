---
name: GitBook style notes
description: A calm, warm-neutral documentation-product look with huge tight-tracked geometric headlines, pill-shaped buttons in near-black and pale stone, and a single hot orange used sparingly as a signal colour.
observed_from: https://www.gitbook.com, https://www.gitbook.com/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by GitBook. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# GitBook: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # page canvas (body)
  surface: "#FAFAF9"           # cards, calculator panels, announcement pill, section tint
  surface-2: "#EFEEED"         # secondary button fill, card borders, subtle dividers
  text: "#1C1917"              # headings and primary text (warm near-black)
  text-muted: "#57534D"        # body paragraphs and nav labels (most frequent grey)
  text-subtle: "#79716B"       # captions, tertiary labels
  text-cool: "#656973"         # occasional cool grey in nav/meta
  border: "#E5E5E5"            # hairlines; cards use 1px #EFEEED
  accent: "#FE551B"            # orange: "New" badge, highlights, small marks
  accent-hover: "#E8622A"      # slightly softer orange seen on filled chips/bars
  primary-button: "#1C1917"    # filled dark pill with white text
  secondary-button: "#EFEEED"  # pale stone pill with dark text
  overlay-subtle: "rgba(0,0,0,0.04)"   # hover wash / faint tint
font:
  heading: "General Sans (variable, bold) -> free substitute: Outfit or 'Plus Jakarta Sans' (weight 700), or system-ui"
  body: "a clean grotesque sans, same family feel as headings -> free substitute: Inter or system-ui"
  mono: "none observed on the pages visited -> use ui-monospace / JetBrains Mono for code"
type-scale-px: [12, 14, 16, 18, 20, 22, 26, 36, 80]
weights: [400, 500, 700]
line-height: { body: 1.6, heading: 1.0-1.2 }   # h1 80/80, h2 26/31, h1 on subpages 36/36, small body 12/19
letter-spacing-em: { heading: -0.02 }          # -1.6px at 80px, -0.52px at 26px, -0.72px at 36px
radius-px: { small: 4, medium: 8, large: 16, pill: 99 }   # also 10 for inputs/chips, 24 for badge pill
spacing-px: [4, 6, 8, 10, 12, 16, 24, 28, 32]
max-content-width-px: 929   # narrow text column; wider sections up to ~1160
shadow: { card: "rgba(0,0,0,0.25) 0 1px 2px 0", popover: "rgba(0,0,0,0.15) 0 4px 12px 0" }
```

## Feel
Quiet and confident. The page is mostly white and warm stone with one enormous, tightly tracked headline centred on the first screen, a short grey paragraph beneath it, and two pill buttons. It feels like a modern editorial software brochure rather than a technical manual: generous air, almost no borders or shadows, and colour held back for a tiny orange accent.

## Colour use
- White canvas dominates; sections are separated by very light stone tints (#FAFAF9) rather than lines.
- Headings and the primary button use warm near-black (#1C1917); body paragraphs are a mid warm grey (#57534D). No pure black on text in the designed components.
- Orange (#FE551B) covers well under 2 percent of the page: a small "New" tag in an announcement pill, small chips and markers. It is never a large fill or a button colour.
- Pale stone (#EFEEED) is the secondary button and card border colour.
- Light mode is the primary experience; some product mockups and panels use a dark stone surface (#1C1917) as feature blocks.

## Type
- Headlines: bold geometric sans, sentence case, very large on the home page (80px, line-height equal to size) and centred, with negative tracking (about -2 percent). Section headings drop to 26-36px with the same tight tracking.
- Body: 16-18px for lead copy and card text, 14px for secondary descriptions and nav, 12px for the smallest labels. Paragraph colour is muted stone, centred under hero headings, left-aligned in cards.
- Nav and buttons use a small, medium-weight label (about 12-14px). No uppercase eyebrow styling; the badge is a sentence-case label.
- Keep line lengths short (around 40-60 characters in the hero paragraph, narrow column).

## Layout
- Centred single column for the hero; content blocks sit in a roughly 930px column, wider feature grids reach about 1000-1160px.
- Top bar: logo left, text link "Login", a pale "Start for free" pill and a dark "Get a demo" pill on the right, plus a menu icon on narrow screens. Very thin, transparent over white.
- First screen: announcement pill, giant headline on two lines, two-line grey paragraph, dark primary pill plus pale secondary pill, centred, with large vertical whitespace.
- Common flex gaps: 10, 4, 24, 8, 16px. Cards on the pricing page sit in a multi-column row and collapse to one column on mobile.
- A floating rounded "Ask" assistant button sits at the bottom right.

## Components
- Primary button: fill #1C1917, white text, pill radius (99px), padding about 10px 14px 12px (taller at 8px 20px in nav), small arrow glyph optional.
- Secondary button: fill #EFEEED (or 70 percent opacity of it), dark text, same pill shape and padding.
- Ghost link button ("Login"): transparent, pill-shaped hit area, padding 10px 15px.
- Announcement badge: pill (24px radius), #FAFAF9 fill, tiny orange "New" chip inside, followed by short grey text and an arrow.
- Cards: radius 16px, fill #FAFAF9 or translucent white, 1px #EFEEED border, padding about 32px 28px, essentially flat; plan cards on pricing are borderless with a name, price and short description.
- Inputs and small chips: radius 8-10px, hairline border, orange fill when active.
- Shadows only on small floating elements (a 1px/2px soft shadow) and popovers (4px/12px, 15 percent black); large decorative shadows appear only around product screenshots.

## Motion
Subtle. Colour changes ease over 0.2s; background and border colours over 0.15s; opacity fades 0.2s. No dramatic parallax noticed; interactions feel like gentle tint changes.

## Do / Don't
- Do set big headlines in bold geometric sans with negative letter-spacing and tight line-height.
- Do use warm stone neutrals (#1C1917, #57534D, #FAFAF9, #EFEEED) instead of cool or pure greys.
- Do use pill-shaped buttons: dark filled for the main action, pale stone for the secondary.
- Do keep orange tiny and purposeful: badges and highlights only.
- Do separate sections with whitespace and faint tints, not heavy borders.
- Don't use drop shadows on ordinary cards; keep them flat with a 1px stone border.
- Don't use uppercase tracked eyebrows or dense, small-radius boxy buttons.
- Don't fill large areas with the orange accent or use it for body links.
