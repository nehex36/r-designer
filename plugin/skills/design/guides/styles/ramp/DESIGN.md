---
name: Ramp style notes
description: A confident, minimal fintech look built from near-black ink, warm off-white paper and one electric lime-yellow accent, with huge light-weight grotesque headlines and tight 6px-rounded controls.
observed_from: https://ramp.com, https://ramp.com/accounts-payable
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Ramp. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Ramp: style notes

## Tokens

```yaml
color:
  background: "#f9f8f5"       # warm off-white page / hero
  surface: "#ffffff"          # cards, panels, inputs
  surface-alt: "#f4f2f0"      # soft grey-beige bands and secondary buttons
  text: "#0c0a08"             # near-black ink, headings and body
  text-muted: "#6e6a68"       # secondary copy (also ink at ~60% opacity)
  border: "#d7d4ce"           # hairlines, dividers
  accent: "#e4f222"           # electric lime-yellow, primary call to action
  accent-hover: "#d6e41a"     # slightly deeper lime (estimated)
  ink-button: "#1c1b17"       # dark solid button / dark sections
  dark-section: "#0c0a08"     # full-bleed dark bands, white text on top
  dark-surface: "#1d1d1d"     # cards on dark bands (also #1a1919, #2a2a2a)
font:
  heading: "Lausanne (proprietary grotesque) -> free substitute: Inter Tight or Inter"
  body: "Lausanne for marketing copy, Inter for UI/legal small text -> free substitute: Inter"
  mono: "none observed"
type-scale-px: [14, 16, 20, 26, 48, 64]
weights: [400]
line-height: { body: 1.3-1.5, heading: 1.0-1.04 }
radius-px: { small: 4, medium: 6, large: 8, pill: 9999 }
spacing-px: [4, 8, 12, 16, 20, 24, 48, 96]
max-content-width-px: 1009
shadow: { card: "none (flat, hairline or tonal separation)", popover: "very soft, tall, low-opacity stack e.g. 0 35px 59px rgba(0,0,0,.03), 0 232px 65px rgba(0,0,0,.008)" }
```

## Feel
Quiet, editorial and expensive-feeling: a lot of empty warm-white space, a single giant sentence as the hero, and one loud lime button as the only saturated colour. Everything is set in regular weight, so hierarchy comes from size and spacing rather than boldness. Occasional full-bleed near-black sections with white text and huge numerals add contrast and rhythm.

## Colour use
About 90 percent of the page is neutral: warm off-white and white sections, near-black text. The lime accent is reserved for the main demo / start button and the occasional highlight; it never fills large areas. Dark ink (#1c1b17) is the second button colour ("Get started") and the colour of dark bands, where text turns white and secondary text is white at 60 percent. Greys are warm (slightly brown), never blue-grey, apart from a few cool grey utility values in cookie/legal UI.

## Type
Headlines are large (64px hero, 48px section titles) in regular weight, line-height about 1.0, with almost no letter-spacing change (-0.01px). Sub-headings and lead paragraphs sit around 20px/26px, body 16px/24px, small and legal text 14px. Sentence case everywhere, short punchy headlines (two clauses, a full stop after each). Big statistic numerals reuse the 64px heading style. Keep line length around 60 characters for body copy.

## Layout
Content column is roughly 1000px wide inside much wider full-bleed bands; some sections stretch to about 1190px. Hero is centred: tiny live-counter caption, giant headline, then an inline email field with a lime submit button, followed by a thin scrolling ticker strip of live metrics at the bottom of the viewport. Sections alternate light and dark with generous vertical padding (roughly 96px). A slim announcement bar sits above a sticky top nav; on small screens the nav collapses and the layout becomes a single centred column.

## Components
- Buttons: 6px radius (8px for the large hero variant), 12-16px padding, 14-16px regular text, no border. Variants: lime fill with ink text (primary), ink fill with white text, white or translucent-white fill with ink text (Sign in), pale beige fill (tertiary).
- Nav: logo left, text links with small chevrons for dropdowns, then Sign in / See a demo / Get started grouped at the right; transparent over the off-white page.
- Inputs: white or light translucent field inside a rounded container, button attached inside on the right.
- Cards: flat white or beige panels with 6-12px radius, no visible shadow, product screenshots inside; dark variants use #1d1d1d.
- Pills and avatars: fully round tags and circular icons appear in small numbers.
- Footer: dense link columns in small 14px text on dark or light ground.

## Motion
Restrained. Colour, background and border transitions are 100-150ms with a standard ease (cubic-bezier .4,0,.2,1). Live number counters and a horizontally scrolling metric ticker are the only attention-grabbing movement.

## Do / Don't
- Do use one lime accent for the single primary action per view.
- Do keep headings at regular weight and let size carry the hierarchy.
- Do use warm off-white and near-black, not pure grey or pure black.
- Do keep corners tight (6px controls) and surfaces flat; separate with tone, not shadows.
- Do write short, confident sentence-case headlines with full stops.
- Don't use bold headlines, gradients or multiple saturated colours.
- Don't use cool blue-greys for the main palette.
- Don't make pill-shaped primary buttons; reserve full rounding for tags and avatars.
