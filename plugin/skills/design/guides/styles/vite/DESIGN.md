---
name: Vite style notes
description: A near-black, developer-tool landing page with crisp white grotesque headlines, a single electric violet accent, hairline grid borders and tiny monospace install snippets; the docs flip to a clean white reading theme with the same violet links.
observed_from: https://vite.dev/ , https://vite.dev/guide/ , https://vite.dev/config/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Vite. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Vite: style notes

## Tokens

```yaml
color:
  background: "#16171d"        # landing page, near-black with a cool blue tint
  surface: "#14121a"           # soft panels, install snippet block (slightly purple-black)
  text: "#ffffff"              # landing body/headings
  text-muted: "#98989f"        # secondary copy; also #867e8e (purple-grey) for small labels
  border: "#3b3440"            # hairline grid/section lines on dark (purple-grey)
  accent: "#6c3bff"            # electric violet: inline code, links in docs, focus glow
  accent-hover: "#b39aff"      # lighter lavender used as the brand tint on dark
  accent-deep: "#6b1eb9"       # darker purple for tips/emphasis on light
  docs-background: "#ffffff"   # documentation pages are light
  docs-text: "#000000"
  docs-code-block: "#f6f6f7"   # fenced code on light pages
  docs-border: "#e2e2e3"
  dark-divider: "#2e2e32"      # neutral divider in dark theme variables
  deep-purple-chip: "#370a7f"  # small filled purple elements
font:
  heading: "APK Protocol (proprietary grotesque) -> free substitute: Inter Tight or Space Grotesk"
  body: "Inter -> free substitute: Inter (Google Fonts)"
  mono: "KH Teka Mono -> free substitute: JetBrains Mono or IBM Plex Mono"
type-scale-px: [12, 14, 16, 18, 24, 32, 40, 48, 60]
weights: [400, 500, 600, 700]
line-height: { body: 1.5-1.75 (24-28px on 16px), heading: 1.0-1.12 }
radius-px: { small: 4, medium: 8, large: 8, pill: 50% (round avatars/dots) }
spacing-px: [4, 8, 12, 16, 24, 32, 40, 82]
max-content-width-px: 992   # landing sections; docs article column about 590-654
shadow: { card: "none (separation by 1px borders)", popover: "none observed" }
```

## Feel
Austere, engineered and a little futuristic: a dark canvas divided by thin purple-grey grid lines, huge tightly tracked white headlines, and one saturated violet used sparingly. It reads like a precision instrument rather than a marketing page; the docs then switch to a plain, quiet white theme so long reading stays easy.

## Colour use
On the landing page roughly 95 percent of the surface is the near-black blue-tinted background, with white text carrying most content and grey (#98989f, #867e8e) for supporting copy. Violet (#6c3bff) is tiny in area: the install command, the primary button outline glow and code. Borders are always the same purple-grey hairline. In the docs, the page is white with black text, violet links and inline code, a very light grey code block, and soft tinted-grey code chips (a translucent blue-grey fill). Tip and callout emphasis uses the deeper purple. Both light and dark exist; the landing is dark by default.

## Type
Headings use a geometric-grotesque display face at medium weight (500) with strongly negative letter-spacing: the hero is 60px with about -3px tracking and 67px line height; section titles 48px with -1.2px; sub-sections 40px with -1px; card titles 24px at 500. Body is Inter 16 to 18px, regular, light grey on dark. Small meta text is 12 to 14px. Code and install commands are monospace 14px with generous 1.7 line height. In docs, h1 is 32px/600 with -0.64px tracking, h2 24px/600 with -0.48px, paragraphs 16px on 28px line height. Headlines are sentence or title case, never all caps; tiny labels ("BY ...") are small and spaced.

## Layout
Sticky 81px top bar with a 1px bottom border in the same dark purple-grey; logo left, short link list (Guide, Config, Plugins, Resources, version), search box with a keyboard hint and an icon menu on the right. The hero is a left-aligned two-column composition: big headline, one short grey sentence, two buttons, then an install box with package-manager tabs (npm, Yarn, pnpm, Bun, Deno) and a one-line command; the right half is empty dark space framed by the grid. Thin vertical and horizontal hairlines with small corner marks give a blueprint-like frame. Sections are stacked with large vertical gaps (80px or more) inside a roughly 1000px container. Docs use a 272px left sidebar and a roughly 650px article column with a right outline.

## Components
- Buttons: 8px radius, 8px 16px padding, about 38px tall, 16px text at weight 500, transparent fill with white text. Primary is distinguished by a violet outline/glow, secondary by a plain light outline; transitions on transform and colour at 0.15s.
- Links: white in nav, violet in docs body; colour fades over 0.25s.
- Cards (testimonials and feature tiles): transparent on the dark background, 8px radius, generous padding (40px 32px), separated by hairline borders rather than shadows.
- Install snippet: darker purple-black panel (#14121a) with 8px corners, tab row in muted grey, active tab underlined in violet, command in violet monospace.
- Inline code: 4px radius, 3px 6px padding, translucent grey fill, violet text.
- Fenced code (docs): #f6f6f7 block, 8px bottom radius, header strip with the file or language label.
- Avatars and dots: fully round.

## Motion
Restrained: colour transitions of 0.25s on links, 0.15s cubic-bezier(0.4, 0, 0.2, 1) on button transform, 0.5s on background-colour when toggling themes, and a short slide/fade on the docs sidebar.

## Do / Don't
- Do use one saturated violet accent and keep it to code, primary action and links.
- Do build the dark page from a near-black blue-tinted base with white text and grey secondary copy.
- Do separate regions with 1px purple-grey hairlines instead of shadows.
- Do set big headings at weight 500 with tight negative tracking and line height close to 1.
- Do keep radii at 4px (chips) or 8px (buttons, cards, panels) only.
- Don't add gradients, drop shadows or multiple accent colours.
- Don't use all-caps display headings or bold 700 for hero text.
- Don't carry the dark theme into long-form docs; use the white reading theme there.
