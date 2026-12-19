---
name: Nuxt style notes
description: A near-black, neutral-grey developer-framework site where one electric green accent, a geometric display face and code-editor mockups carry the whole identity.
observed_from: https://nuxt.com, https://nuxt.com/docs/getting-started/introduction
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Nuxt. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Nuxt: style notes

## Tokens

```yaml
color:
  background: "#0a0a0a"      # page background in dark mode (the default observed theme)
  surface: "#171717"         # cards, inline code chips, panels
  surface-translucent: "rgba(23,23,23,0.5)"  # header / frosted layers
  text: "#e5e5e5"            # body text
  text-strong: "#ffffff"     # headings
  text-muted: "#a3a3a3"      # descriptions, nav secondary, captions (most common text colour)
  border: "#262626"          # hairlines on cards, dividers, code blocks
  accent: "#00dc82"          # signature green: primary button, links, highlighted heading words
  accent-hover: "#00c476"    # slightly darker/softer green on hover (approximate)
  accent-soft: "rgba(0,220,130,0.1)"  # tinted badge / chip background behind green text
  on-accent: "#171717"       # dark text on green buttons
  inverse-bg: "#e5e5e5"      # light grey filled neutral buttons/chips
  syntax-cyan: "#89ddff"     # code: keywords/tags
  syntax-red: "#f07178"      # code: tags/properties
  syntax-amber: "#ffcb6b"    # code: strings/values
font:
  heading: "Outfit -> free substitute: Outfit (Google Fonts), fallback Poppins / system-ui"
  body: "Inter -> free substitute: Inter (Google Fonts), fallback Segoe UI / system-ui"
  mono: "system monospace stack (ui-monospace, SFMono-Regular, Menlo, Consolas) -> free substitute: JetBrains Mono or system mono"
type-scale-px: [12, 14, 15, 16, 18, 20, 24, 36, 48, 72]
weights: [400, 500, 600]
line-height: { body: 1.75 (28px at 16px; 24px in UI chrome), heading: 1.0 on hero (72/72), 1.11-1.4 elsewhere }
radius-px: { small: 4, medium: 6, large: 8, pill: 9999 }
spacing-px: [4, 6, 8, 12, 16, 24, 32, 48, 64]
max-content-width-px: 1280   # wide shell; prose column about 550-700 on docs pages
shadow: { card: "none (flat; depth comes from borders and tone)", popover: "0 10px 15px -3px rgba(0,0,0,0.3), 0 4px 6px -4px rgba(0,0,0,0.3)" }
```

## Feel
Quiet and technical. A very dark neutral canvas, white display type and a single vivid green that appears only where attention is wanted. The hero pairs a huge tightly set headline (with one phrase in green) with a realistic code-editor panel, so the page reads like a tool you can open rather than a marketing poster.

## Colour use
Neutral greys do about 95% of the work: #0a0a0a canvas, #171717 raised areas, #262626 borders, #a3a3a3 for secondary text. Green (#00dc82) is reserved for the main call-to-action fill, inline links, the highlighted headline words, version badges and small icons. Syntax colours (cyan, coral, amber) appear only inside code. A light theme exists via a toggle in the header; the dark theme is the default observed.

## Type
Headings use a rounded geometric sans (Outfit) at weight 500, never bold. Hero h1 is 72px with 72px line height and about -1.8px letter spacing (-2.5%); docs h1 36px, h2 24px, h3 20px. Body text is Inter at 16px with generous 28px leading on docs pages; UI labels, nav and buttons are 14px at weight 500. Small meta (badges, counts) is 12px. Code is 14px mono. Case is sentence case throughout; no uppercase tracking labels. Prose column is about 550-700px.

## Layout
Fixed top bar 64px tall with a frosted, semi-transparent dark fill: logo left, short text nav (Docs, Modules, Templates, Showcase and similar) in the centre-left, utility icons (search with keyboard hint, theme toggle, GitHub star count) on the right. The hero is a two-column split: headline, short grey paragraph, button row and an install command chip on the left; a bordered code-editor mockup with file tree and tabs on the right. Sections are generous vertically (64-96px). Docs pages use three columns: left nav, centred prose, right on-this-page list. On narrow screens the columns stack and the nav collapses to a menu.

## Components
- Primary button: green fill, dark text, 6px radius, 14px/500 text, about 8px by 12-16px padding.
- Secondary button: dark surface with a thin #262626 border and white text, same radius, often with a small icon (play, copy).
- Ghost nav buttons: transparent, grey text, 6px radius, 6px padding, turn lighter on hover.
- Badge: small 4px-radius chip with green text on 10% green tint, or a fully rounded announcement pill with a trailing arrow.
- Inline links: green, no underline.
- Cards: #171717 or translucent fill, 1px #262626 border, 8px radius, no shadow.
- Code blocks: dark panel, 1px border, 8px radius, tabbed filename header, 14px mono; inline code is a #171717 chip with 6px radius.
- Command chip: monospace text with a copy icon, boxed in a border.

## Motion
Short and restrained: colour, background and border transitions at 150ms with an ease-out-ish cubic-bezier(0.4, 0, 0.2, 1). No heavy parallax observed; any hero decoration is subtle.

## Do / Don't
- Do keep the canvas near-black and neutral; put colour only in the one green accent.
- Do set headings in a rounded geometric sans at medium weight with tight tracking at display sizes.
- Do separate surfaces with 1px dark-grey borders instead of shadows.
- Do use 6px radius for controls and 8px for cards and code panels.
- Do show real code or product UI in the hero rather than abstract art.
- Don't use bold 700 headings, uppercase labels or multiple accent hues.
- Don't underline links or add drop shadows to cards.
- Don't fill large areas with green; keep it to buttons, links, badges and a headline highlight.
