---
name: Jenkins style notes
description: A friendly, light and airy open-source project site that pairs a bookish serif wordmark-style headline and a cartoon mascot with plain system-font body text, soft tinted pill-ish buttons, and one big saturated orange-red gradient banner.
observed_from: https://www.jenkins.io, https://www.jenkins.io/doc/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Jenkins. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Jenkins: style notes

## Tokens

```yaml
color:
  background: "#ffffff"   # main page background
  surface: "#f7f7f7"      # hero panel, light off-white sections (approximate, from visual check)
  text: "#000c1a"         # body text, very dark navy
  text-muted: "#476485"   # secondary text, slate blue-grey
  border: "#e5e8ec"       # hairlines (approximate; the site rarely uses visible borders)
  accent: "#1b6ceb"       # links and primary action text (measured in wide-gamut as ~ P3 0.135/0.417/0.93)
  accent-hover: "#1558c0" # darker blue (inferred)
  # additional
  accent-tint: "rgba(27,108,235,0.10)"   # primary button fill, a 10% wash of the accent
  neutral-tint: "rgba(71,100,133,0.10)"  # secondary button fill, a 10% wash of slate
  nav-dark: "#1f2328"     # top bar, near-black charcoal (approximate from screenshot)
  teal: "#168bb9"         # small teal accents/badges
  banner: "linear-gradient(orange #f08a1c -> red-orange #e8402a)"  # large hero-band image area
  on-dark: "#ffffff"      # text on nav and banner
font:
  heading: "Georgia (serif) on the big home hero title; system sans for all other headings -> free substitute: Source Serif 4 / Georgia for the hero, Inter for others"
  body: "system-ui, Segoe UI, Roboto, Noto Sans, Oxygen, Ubuntu stack -> free substitute: Inter or the same system stack"
  mono: "not observed on visited pages -> use ui-monospace, JetBrains Mono"
type-scale-px: [14, 16, 24, 28, 32, 64]
weights: [400, 450, 700]
line-height: { body: 1.66, heading: 1.2 }
radius-px: { small: 5, medium: 10.5, large: 16, pill: 9999 }
spacing-px: [8, 18, 24, 48]
max-content-width-px: 960
shadow: { card: "0 30px 70px -50px rgba(0,0,40,0.3)", popover: "0 0 0 2px #fff (ring)" }
```

## Feel
Warm and approachable rather than corporate: a large cartoon butler mascot sits beside a chunky serif title on a near-white hero, then a full-bleed swirling orange-to-red gradient carousel takes over. Everything else is quiet, system-font and navy-on-white, so the mascot and the orange band carry the personality.

## Colour use
White dominates, with near-black navy text (about 130 text elements) and a vivid blue for links and calls to action (about 100). Slate grey-blue handles secondary lines. The top bar is dark charcoal with white text, and a search field appears as a translucent pill. The only large saturated area is the orange/red gradient banner under the hero. Buttons use faint 10% tints instead of solid fills. No dark mode was observed.

## Type
The home title is about 64px bold Georgia-style serif, in the dark navy. Inside docs, h1 is 32px, h2 28px, h3 24px, all bold, tight (line-height about 1.2) in the system sans. Body copy is 16px at roughly 1.66 line-height. Buttons and small UI text are 14px at weight 450. Sentence case, default letter-spacing, no uppercase labels. Hero subtitle is bold and short, followed by a smaller paragraph.

## Layout
Single centred 960px container. The home first screen splits in two: mascot illustration left, title, tagline, short paragraph and two buttons right, with a diagonal white wedge cutting into the gradient band below. Docs pages are a plain single column on white with generous vertical spacing. The nav collapses to a hamburger at narrow widths and the search stays visible.

## Components
- Buttons: 14px text, padding 8px 18px, radius about 10.5px, no border. Primary has a pale blue tint with blue text; secondary has a pale slate tint with navy text.
- Links: blue, no heavy underline, 0.2s colour transition.
- Navigation: slim dark bar, bold serif brand wordmark at left in white, search pill and menu icon at right.
- Search: rounded pill with a translucent white background and small keyboard-hint chips.
- Carousel: large arrows on the left and right edges over the gradient band.
- Circular avatars and icons: many round (50-100% radius) elements with a 2px white ring.
- Cards: borderless, lifted only by a very soft, long, low-offset shadow.

## Motion
Short 0.2s transitions on links and buttons; the banner is a carousel with arrow controls. Nothing flashy.

## Do / Don't
- Do keep pages white with near-black navy text and slate secondary text.
- Do use one serif display title per page and system sans for everything else.
- Do make buttons soft tinted pills (about 10px radius) rather than solid blocks.
- Do reserve the orange-red gradient for one big hero band.
- Do keep content in a 960px column with roomy line-height.
- Don't add heavy borders or hard drop shadows; use faint, long shadows.
- Don't introduce extra saturated colours beyond blue links and the orange banner.
- Don't use uppercase tracking labels or multiple display fonts.
