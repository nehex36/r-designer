---
name: Character.AI style notes
description: A soft, near-monochrome interface with warm light-grey canvas, near-black pill buttons, rounded floating cards over a large muted photo, and a friendly geometric sans.
observed_from: https://character.ai, https://character.ai/about
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Character.AI. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Character.AI: style notes

## Tokens

```yaml
color:
  background: "#F4F4F5"        # page canvas (light mode, cool-neutral grey)
  surface: "#FAFAFA"           # cards, sign-up panel (near white, sometimes #FFFFFF)
  surface-subtle: "#E4E4E7"    # quiet fills, dividers areas
  text: "#26272B"              # headings and body, soft charcoal
  text-strong: "#1F2937"       # lead paragraphs
  text-muted: "#585962"        # secondary labels, footer links, captions
  border: "#D9D9DF"            # outlined buttons, input outline
  border-strong: "#6B7280"     # rare, stronger outline
  accent: "#202024"            # primary action: near-black fill
  accent-hover: "#131316"      # deeper black on hover/dark sections
  on-accent: "#FAFAFA"         # text on black buttons
  dark-section: "#202024"      # dark bands on informational pages
  dark-deep: "#131316"
font:
  heading: "atHauss (proprietary geometric grotesk) -> free substitute: Hanken Grotesk or Inter"
  body: "atHauss -> free substitute: Hanken Grotesk, fallback ui-sans-serif, system-ui"
  mono: "none observed"
type-scale-px: [11, 12, 14, 16, 18, 20, 30, 36]
weights: [400, 500, 600, 700]
line-height: { body: 1.5, heading: 1.11 }
letter-spacing: { h1: "-0.02em" }
radius-px: { small: 12, medium: 24, large: 32, pill: 9999, button: 30 }
spacing-px: [4, 8, 12, 16, 24, 32, 48]
max-content-width-px: 1016
shadow: { card: "0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)", popover: "same soft tailwind-style medium shadow" }
```

## Feel
Calm, quiet and slightly dreamy. A pale grey canvas, one big faded photograph, and a single white card floating on top make the first screen feel like a gentle invitation rather than a product pitch. Colour is almost absent; black pills carry all the emphasis.

## Colour use
Roughly 90% of the surface is neutral: the grey canvas, white cards and charcoal text. Near-black appears only on primary buttons and on dark bands in informational pages (white text on #202024). Muted grey #585962 handles most small text. No saturated brand colour in the chrome; colour comes from imagery. Third-party sign-in buttons keep black fills with their own small glyphs.

## Type
Single sans family throughout. H1 is 36px, weight 600-700, tight line-height (40px) and slightly negative tracking. H2 30px bold, H3 20px regular. Body 16px/24px, lead text 18px/27px, UI labels 14px, footer and captions 11-12px. Sentence case; headline centred inside cards, left aligned on text pages. Short line lengths.

## Layout
Slim top bar: wordmark in lowercase with parentheses at left, small black "Sign up" pill and a light outlined "Login" pill at right, thin bottom hairline. The hero is a large rounded image frame (about 24-32px radius) inset from the edges, with a white card overlapping its left side holding the headline, three stacked full-width buttons and tiny legal text. Content width stays near 1000px. Info pages use stacked sections alternating light and dark bands with generous vertical padding. On narrow screens the card goes full width over the image.

## Components
- Primary button: #202024 fill, #FAFAFA text, 14px, horizontal padding 16px, height about 40px, 30px radius (pill-like). Transitions on transform, colour and background.
- Secondary button: transparent or white with 1px #D9D9DF border, same shape, dark text.
- Sign-in stack: full-width black buttons with 12px radius and small icon at left, then an "or" divider in muted grey, then an outlined email button.
- Cards: #FAFAFA, 24-32px radius, medium soft shadow, 24px padding.
- Links: same charcoal as text, no underline until hover; footer links muted grey.
- Nav: plain text links, no boxes.

## Motion
Short 0.25s transitions on button colour, background and a slight transform (press or lift). No heavy animation observed on static pages.

## Do / Don't
- Do keep the canvas neutral grey and let one image provide colour.
- Do use near-black pill buttons for the single main action per view.
- Do round everything generously: 12px inputs, 24-32px cards, pill buttons.
- Do keep shadows soft and low, one level only.
- Do use tight, slightly negative tracking on large headings.
- Don't introduce bright accent colours into the interface chrome.
- Don't use sharp corners or thick borders; outlines are 1px light grey.
- Don't crowd the first screen; one card, one headline, three actions.
