---
name: PlanetScale style notes
description: A austere, terminal-flavoured documentation look where everything is set in one monospace size on a near-white page, with hairline boxes, ASCII-style framing and a single hot orange call to action.
observed_from: https://planetscale.com/ ; https://planetscale.com/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by PlanetScale. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# PlanetScale: style notes

## Tokens

```yaml
color:
  background: "#fafafa"   # main page background (nav and page body)
  surface: "#ffffff"      # inputs, selected cells, code/diagram panels (#fafafa also used inside panels)
  surface-muted: "#ebebeb" # tag chips, table header cells, toggles in the off state
  surface-inverse: "#111111" # dark inline "learn more" chips and dark footer-style strips
  text: "#414141"         # body text, headings in sections (dark grey, not black)
  text-strong: "#000000"  # page title (h1) and emphasis
  text-muted: "#737373"   # captions, secondary labels
  text-faint: "#c1c1c1"   # disabled, decorative separators
  border: "#414141"       # 1px outlines on grids, inputs and cards (same as body text)
  accent: "#f35815"       # primary action (orange), used for the "get in touch" style button
  accent-hover: "#d94c0f" # assumed slightly darker orange; hover not captured
  link: "#0b6ec5"         # inline links, selected-state fills and card outlines (blue)
  banner: "#fbca00"       # announcement strip at the very top (yellow)
  warning: "#d19f03"      # darker yellow for notices
font:
  heading: "system monospace stack (ui-monospace, SF Mono, Menlo, Consolas, Liberation Mono) -> free substitute: JetBrains Mono or IBM Plex Mono"
  body: "same monospace stack -> free substitute: JetBrains Mono or IBM Plex Mono"
  mono: "same monospace stack (the whole site is monospace)"
type-scale-px: [11, 12, 16]
weights: [400, 500, 600, 700]
line-height: { body: 1.5 (24px), heading: 1.5 (24px) }
radius-px: { small: 0, medium: 0, large: 0, pill: 9999 }   # pill only on one tiny round element (logo dot)
spacing-px: [4, 8, 16, 24, 32]
max-content-width-px: 1280   # inner prose blocks about 800
shadow: { card: "none", popover: "none" }
```

## Feel
It reads like a well-kept README rendered in a terminal. One monospace face at one size does nearly all the work, so hierarchy comes from weight, colour and boxes rather than scale. Square corners, 1px dark-grey rules and box-drawing characters give it an engineered, no-decoration character, and a lone orange button supplies the only real heat.

## Colour use
Roughly 90 percent of the page is warm-neutral: pale grey (#fafafa) ground with dark-grey (#414141) text. Blue (#0b6ec5) is the link and selection colour, appearing on inline links and on active toggles in pricing tables. Orange (#f35815) is reserved for one or two primary buttons per screen. A yellow strip sits above the nav as an announcement bar. Black is kept for the page title only. Light mode only was observed; no dark mode switch was seen.

## Type
All text is monospace at 16px with a 24px line-height; the only exceptions are 11-12px labels and diagram text. Headings are not larger: h1 to h3 are the same 16px, bold (700), differing mainly in colour (black for the title, dark grey for sections). Links are underlined or blue and semi-bold (600). Letter-spacing is default, no uppercase transforms. Paragraphs run in narrow columns of roughly 60-80 characters, left aligned.

## Layout
Content is left-aligned in a column up to about 1280px, with prose blocks near 800px. The first screen is: yellow announcement bar, a slim nav (logo, text links separated by thin vertical bars, sign-in at the right, an outlined and a filled button), then a bold one-line title with a left rule, two short paragraphs, and a bordered customer-logo grid of equal square cells (4 columns) with 1px dividers. Sections are separated by whitespace and ruled boxes rather than coloured bands. On narrow screens the grid and tables collapse and everything stacks into one column.

## Components
- Primary button: orange fill, white semi-bold text, square corners, tight padding (about 0 8px with a line-height of 24px, so it looks like a tag). Secondary: white or transparent with a 1px dark-grey (or orange) outline.
- Inline chips: dark (#111) fill with white text and 4px side padding for "learn more" style links; light grey (#ebebeb) chips for option labels; blue-filled chips for the selected option.
- Links: blue in running text, inline, no hover shadow.
- Nav: text links with small dropdown carets, separated by pipe characters, on the same pale ground as the page.
- Cards and grids: 1px #414141 borders, square, 16-24px inner padding, no shadow. Logo wall uses a shared-border grid.
- Code and diagrams: ASCII box-drawing diagrams in white panels with 16px padding, 12px text, 500 weight.
- Forms/selects: white fill, 1px dark outline, 8px horizontal padding, square.
- Tables (pricing): grey header cells, white body cells, 1px grid lines.

## Motion
Transitions are declared on all elements but nothing flashy was noticeable; interactions are immediate colour or fill swaps. No parallax, no large animations seen.

## Do / Don't
- Do set everything in one monospace family at 16px/24px and vary weight or colour for emphasis.
- Do use 1px dark-grey borders and square corners for every box.
- Do keep the page ground #fafafa and text #414141; reserve pure black for the title.
- Do use orange for the single primary action and blue for links and selected states.
- Do frame diagrams and data with box-drawing characters and plain tables.
- Don't add shadows, gradients, rounded corners or large display headings.
- Don't use more than one accent colour per component.
- Don't centre long text; keep it left aligned in narrow columns.
