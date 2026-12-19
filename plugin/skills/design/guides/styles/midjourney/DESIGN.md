---
name: Midjourney style notes
description: A dark, terminal-flavoured page in deep midnight navy, set entirely in monospace, with small frosted pill buttons tinted in jewel colours floating over a moving field of glowing text.
observed_from: https://www.midjourney.com/ (redirects to /home), https://www.midjourney.com/careers
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Midjourney. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Midjourney: style notes

## Tokens

```yaml
color:
  background: "#06051D"   # home page base, near-black indigo (careers page uses #061434 / #101A2D panels)
  surface: "#101A2D"      # panels / collapsible blocks on content pages
  text: "#CBD5E1"         # body copy, cool pale slate (oklch 0.869 0.022 253)
  text-strong: "#FFFFFF"  # headings
  text-muted: "#94A3B8"   # secondary / small labels
  text-faint: "#64748B"   # tertiary
  border: "rgba(255,255,255,0.10)"  # 0.5px hairline on pills and panels
  accent: "#63B3ED"       # inline links, sky blue
  accent-hover: "#90CDF4"
  # pill buttons are translucent tints (about 20% alpha) over the background, each with a light text of the same hue:
  pill-green: "rgba(16,185,129,0.20)"   # text #ECFDF5 (sign up)
  pill-amber: "rgba(180,83,9,0.20)"     # text #FFF7ED (log in / docs)
  pill-rose:  "rgba(190,18,60,0.20)"    # explore
  pill-blue:  "rgba(30,64,175,0.20)"
  highlight: "#FACC15"    # small amber emphasis text
  scrim: "rgba(0,0,0,0.60)"  # dark glass behind the floating action group
font:
  heading: "JetBrains Mono -> free substitute: JetBrains Mono (Google Fonts), fallback ui-monospace, Menlo, Consolas"
  body: "JetBrains Mono for page copy; DM Sans for buttons/UI -> free: JetBrains Mono / DM Sans (both Google Fonts)"
  mono: "JetBrains Mono"
type-scale-px: [14, 16, 20, 24, 30]
weights: [400, 490]
line-height: { body: 1.625 (26px at 16px), heading: 1.625 (48.75px at 30px) }
radius-px: { small: 4, medium: 8, large: 8, pill: 9999 }
spacing-px: [6, 8, 16, 20, 22, 24, 64]
max-content-width-px: 896
shadow: { card: "none", popover: "0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)" }
```

## Feel
Midjourney's public site feels like a quiet night-time console. Everything is monospace, dark and low-key, and the only drama is a full-bleed hero where a field of glowing code-like text drifts and warps behind a centred wordmark. Interface chrome is almost invisible: tinted glass pills, hairline borders, no heavy cards.

## Colour use
Roughly 95% of the surface is deep indigo or navy. Text is cool grey-blue slate for body copy, pure white for headings, and sky blue for links. Colour appears mostly as hue-coded pill buttons (green for sign up, amber for log in, rose for explore), each a faint translucent wash with pale same-hue text. The site is effectively dark-only; any light grey (#2E3038) text seen in the DOM is not part of the visible look.

## Type
Headings and body are both JetBrains Mono at regular weight: no bold headings. Hierarchy comes from size alone (30 / 24 / 20 / 16 / 14) and from white versus slate colour. Headings carry a small outlined icon in a violet tone before them (for example in the About heading). Line height is generous (about 1.6). Body lines run to roughly 80-90 characters inside a 896px column. UI labels in buttons use DM Sans at weight about 490, sentence case, no letter-spacing, no uppercase.

## Layout
Home: full-viewport animated hero with the wordmark centred, a horizontal group of three pills beneath it inside a dark rounded glass strip, then the About text beginning right below the fold in a single left-aligned column. Content pages use one centred column up to 896px with 24px side padding and about 64px vertical padding. Sections are stacked, with collapsible blocks as panels (16px padding, 4px radius, #101A2D fill) separated by 8px gaps. Layout is single-column on all sizes, so mobile is simply the same column narrower.

## Components
- Pill button: padding 8px 20px, fully rounded, 0.5px white-10% border, tinted translucent fill, small soft shadow, 16px DM Sans, a small line icon at left, 0.15s ease transition.
- Glass group: black at 60% alpha behind the pill row, rounded 8px or more.
- Link in text: sky blue (#63B3ED), underlined, same size as body.
- Panels / accordions: flat navy fill, 4px radius, no border, white heading (20px) and slate body.
- Footer-style links: plain slate text, email addresses inline.
- No forms or inputs seen on public pages.

## Motion
Hero text field is animated continuously. Buttons ease colour and shadow over 0.15s with a standard cubic-bezier(0.4,0,0.2,1). Otherwise pages are still.

## Do / Don't
- Do set all long copy in a monospace face at regular weight with 1.6 line height.
- Do keep backgrounds in deep indigo/navy and let text be slate, with white only for headings.
- Do make buttons fully rounded translucent tints with a hairline border; give each action its own hue.
- Do keep content in one narrow centred column (about 900px).
- Don't use bold type, uppercase labels, or heavy drop shadows.
- Don't use solid saturated button fills or bright gradients; colour stays at about 20% alpha.
- Don't put content in rounded, bordered, elevated cards; panels are flat and square-ish (4px).
- Don't use light backgrounds.
