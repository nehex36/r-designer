---
name: v0 style notes
description: A quiet, near-monochrome light interface in neutral greys with a single near-black action colour, tight geometric sans type with negative tracking, hairline borders and almost no shadows, so the prompt box and generated work carry the page.
observed_from: https://v0.app, https://v0.app/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by v0 or Vercel. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# v0 (by Vercel): style notes

## Tokens

```yaml
color:
  background: "#fafafa"      # page canvas (rgb 250,250,250)
  surface: "#ffffff"         # prompt box, cards, secondary buttons, header controls
  surface-muted: "#ebebeb"   # chips, subtle fills, dividers-as-fills
  surface-subtle: "#f2f2f2"  # rare hover/fill
  text: "#171717"            # headings, body, primary labels (rgb 23,23,23)
  text-muted: "#4d4d4d"      # nav links, secondary copy (rgb 77,77,77)
  text-faint: "#7d7d7d"      # captions, placeholders, helper text
  text-disabled: "#a8a8a8"   # very low emphasis; also #c9c9c9
  border: "#ebebeb"          # default hairline (most frequent border)
  border-alpha: "rgba(0,0,0,0.08)"  # pills, chips, outlined controls
  border-strong: "#e4e4e7"   # outlined secondary buttons (Log In style)
  accent: "#171717"          # primary action: near-black fill, white text
  accent-hover: "#2b2b2b"    # slightly lifted black (inferred, subtle)
  on-accent: "#ffffff"
  # No chromatic brand colour on the chrome; colour comes from template/preview imagery.
font:
  heading: "Geist Sans (custom-loaded) -> free substitute: Geist on Google Fonts, else Inter"
  body: "Geist Sans -> free substitute: Geist, else Inter / system-ui"
  mono: "Geist Mono -> free substitute: Geist Mono, else JetBrains Mono / ui-monospace"
type-scale-px: [10, 13, 14, 16, 20, 24, 32, 48, 64]
weights: [400, 450, 500, 600]
line-height: { body: 1.5 (16px/24px), small: 1.43 (14px/20px), heading: 1.0-1.25 }
radius-px: { small: 4, medium: 6, large: 12, pill: 9999, card: 16, field: 8 }
spacing-px: [4, 6, 8, 10, 12, 16, 24, 64, 80, 96]
max-content-width-px: 1264
shadow: { card: "none or 0 1px 1px rgba(0,0,0,.02), 0 4px 8px -4px rgba(0,0,0,.04)", popover: "very soft, multi-layer, under 6% black" }
```

## Feel
A hushed, tool-like canvas: off-white page, pure-white raised objects, black text and a single black button style. Headlines are set large and tightly tracked in a geometric sans, giving a confident, engineered look, while everything else stays small and grey. The hero is almost entirely a single centred prompt field, so the product itself reads as the interface.

## Colour use
Roughly 95% of visible text is the near-black or one of two greys; the page is one off-white with white surfaces lifted from it by a hairline rather than a shadow. Black appears only on the primary button (sign-up, select plan, get started) and occasional dark template previews. Light theme observed; the root declares a light colour scheme. Any colour seen on the page lives inside preview thumbnails, not in the UI.

## Type
One family for everything (geometric grotesque), plus a matching mono for small technical labels. Headings run 24 to 64px at weight 450 to 600 with strong negative letter-spacing (about -0.04em at the largest, -0.04em at 24px, -0.02em at 48 to 32px as measured values -3.84, -2.88, -1.28, -0.96px). Hero statements are sentence case, often a short three-beat line. Body is 16px, UI and card text 14px, captions 13px. Section subheads in cards are 14px at weight 500. Line length stays short, around 40 to 70 characters.

## Layout
Centred column, content width up to about 1264px with narrower inner columns (roughly 670px for the prompt area). Pages are a vertical stack of sections with 64 to 96px vertical padding; hero sits near the top with a small announcement pill above the headline, then the prompt box, then a row of suggestion pills, then a template gallery in a multi-column grid. Pricing uses three equal columns divided by hairline rules, with 24px top padding and no card fill. Gaps cluster at 8, 12, 16, 24 and 64px. The header is a slim bar: wordmark left, small grey text links, then an outlined Log In and a black Sign Up at right. Mobile collapses the nav and stacks grids to one column.

## Components
- Primary button: 32 to 40px tall, background #171717, white 14px text at weight 500, horizontal padding 12 to 16px, radius 6px in the header and full pill in marketing blocks.
- Secondary button: white fill, 1px #e4e4e7 or rgba(0,0,0,.08) border, dark text, same size and radius.
- Nav links: 14px, #4d4d4d, 6px by 12px padding, 6px radius, hover gives a faint grey fill.
- Prompt box: white, about 12 to 16px radius, hairline border, a barely there layered shadow, grey placeholder, small model selector bottom-left and a round send control bottom-right.
- Suggestion chips and announcement pill: white, fully round, 1px alpha border, 13 to 14px text with a tiny leading icon.
- Cards and template tiles: 12 to 16px radius, thumbnail fills the top, title and meta below in 14px and 13px grey; a dark and a light thumbnail sit side by side.
- Tabs/filters: pill chips in a row, grey text, selected one outlined.
- Footers and pricing rows: hairline dividers, no fills, small grey text.

## Motion
Short and neutral: 150ms colour/background transitions with the standard ease (0.4, 0, 0.2, 1), 300ms for opacity and transform on larger elements, and an occasional springy 600ms overshoot on small icon or chip entrances. Nothing loops or parallaxes on the first screen.

## Do / Don't
- Do build on #fafafa with white raised surfaces and 1px #ebebeb borders; skip heavy shadows.
- Do use one black button style for the single primary action per view.
- Do set headings tight (negative tracking) and keep body at 14 to 16px in #171717 or #4d4d4d.
- Do use fully round pills for chips and secondary controls, 6 to 8px radius for form chrome, 12 to 16px for large containers.
- Do keep tiny meta text in a mono or 13px grey for a technical tone.
- Don't introduce a coloured accent into the interface; let content supply colour.
- Don't use gradients, glows or coloured shadows on chrome.
- Don't fill pricing or feature blocks with panels when a rule line will do.
