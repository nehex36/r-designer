---
name: OpenAI style notes
description: A near-monochrome, airy editorial look: pure white canvas, black type in a soft geometric sans, translucent grey pills, and large saturated photographic or gradient tiles as the only colour.
observed_from: https://openai.com, https://openai.com/api/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by OpenAI. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# OpenAI: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"      # main page background
  surface: "rgba(0,0,0,0.04)" # pills, secondary buttons, chips (translucent black tint)
  surface-strong: "#F1F1F1"  # occasional solid light-grey panel
  text: "#000000"            # body and headings
  text-muted: "rgba(0,0,0,0.60)"  # secondary copy, captions, inactive nav
  text-faint: "rgba(0,0,0,0.44)"  # placeholders, icon buttons
  border: "rgba(0,0,0,0.12)" # hairlines, outlined pills
  accent: "#000000"          # primary action is a solid black pill
  accent-hover: "rgba(0,0,0,0.80)"  # slightly softened black (approximation)
  on-accent: "#FFFFFF"
  media-sky: "#8AD1FD"       # example saturated tile colour behind imagery; tiles vary per story
font:
  heading: "proprietary geometric sans (OpenAI Sans) -> free substitute: Inter or 'DM Sans'"
  body: "same family -> free substitute: Inter"
  mono: "none observed -> ui-monospace, 'JetBrains Mono'"
type-scale-px: [13, 14, 16, 20, 24, 28, 42, 53]
weights: [400, 500]
line-height: { body: 1.54, heading: 1.05-1.17 }
letter-spacing: { body: "-0.01em", heading: "-0.02em" }
radius-px: { small: 8, medium: 12, large: 16, pill: 999 }
spacing-px: [4, 8, 16, 20, 32, 48, 80]
max-content-width-px: 1280   # approximate; content sits inside generous side margins
shadow: { card: "0 4px 6px rgba(0,0,0,0.02), 0 0 2px rgba(0,0,0,0.05)", popover: "0 3px 6px rgba(0,0,0,0.04), 0 4px 80px 8px rgba(0,0,0,0.04), 0 0 1px rgba(0,0,0,0.62)" }
```

## Feel
Quiet and confident. Almost everything is black on white with generous empty space; weight stays at regular/medium, never bold. Colour arrives only inside large rounded media tiles (sky blue, photography, gradients), so the imagery is the decoration and the interface stays out of the way.

## Colour use
White covers roughly 90% of the page. Black is used for text and for the single primary button. Greys are always black at reduced opacity (4% fills, 12% borders, 44-65% text) rather than fixed hex greys, which keeps tints consistent on any backdrop. Saturated colour appears only in story cards and hero media. No coloured links or brand accent in the UI chrome. A dark treatment exists for overlays on imagery (white text on tiles).

## Type
One sans family throughout. Headings are medium weight with slightly negative tracking, sizes stepping roughly 53 / 42 / 29 / 20 px on content pages. Body is 16px regular with a loose 1.54 line height. Buttons and chips are 13-14px medium. Sentence case everywhere; no uppercase labels. Keep line length to about 60-70 characters.

## Layout
Centred, airy single-column start: the home first screen is a short centred prompt-style question with a large rounded input panel and a row of pill suggestions, followed by a grid of large rounded media cards of mixed sizes (one wide, one narrow portrait). Section rhythm is large vertical gaps (80px or more). Header is minimal: wordmark at left, small search/login/CTA cluster at right. Cards use consistent 8-16px corner rounding and collapse to a single column on mobile.

## Components
- Primary button: solid black, white 14px medium text, 40px tall, 0 20px padding, fully round.
- Secondary button: rgba(0,0,0,0.04) fill, black text, same size and pill shape.
- Icon buttons: 999px circles, faint grey glyph on tint.
- Chips / suggestion pills: outlined or tinted pill, 13-14px text.
- Input panel: white, large radius, soft wide shadow, muted placeholder text, small round send button.
- Cards: large image-led tiles with 8px+ radius, text overlaid in white on saturated or photographic backgrounds; no visible border.
- Nav: plain text links, 16px, black, no underline; dropdown chevron on Log in.
- Footer: text-link columns in muted grey (not examined in detail).

## Motion
Short colour/background transitions of 0.15-0.2s with linear or standard ease on buttons and pills. The placeholder text in the home input rotates vertically. Otherwise restrained.

## Do / Don't
- Do keep the page white and let one image or tile supply colour.
- Do build greys from black at low opacity.
- Do use pill-shaped buttons with a solid black primary.
- Do keep weights to 400 and 500 with slight negative letter-spacing on large text.
- Don't add a brand colour to links, buttons or backgrounds.
- Don't use heavy shadows or borders; at most a faint, very wide shadow on floating panels.
- Don't use uppercase labels or bold headings.
- Don't crowd the layout: keep big gaps between sections.
