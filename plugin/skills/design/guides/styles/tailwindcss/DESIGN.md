---
name: Tailwind CSS style notes
description: A crisp, near-white documentation and marketing look with oversized tightly tracked sans headlines, hairline translucent borders, pill-shaped black buttons and dark code windows with pink and sky-blue syntax accents.
observed_from: https://tailwindcss.com ; https://tailwindcss.com/docs/installation (redirects to /docs/installation/using-vite)
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Tailwind Labs / Tailwind CSS. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Tailwind CSS: style notes

## Tokens

```yaml
color:
  background: "#ffffff"        # page background, light mode
  surface: "#f8fafc"           # very light slate wash; also faint tinted panels (near-black at 2.5-5% alpha)
  text: "#030712"              # near-black with a blue tint; about 1,400 text nodes on the home page use it
  text-muted: "#4a5565"        # lead paragraphs and secondary copy
  text-subtle: "#6a7282"       # sidebar group labels, captions
  text-faint: "#90a1b9"        # placeholder-like and tertiary text on dark code
  border: "rgba(3,7,18,0.05)"  # hairline; stronger variant rgba(3,7,18,0.20) for outlines
  accent: "#000000"            # primary action: solid black pill button, white label
  accent-hover: "#1f2937"      # slightly lifted black (not measured; use a small lightening)
  highlight-pink: "#f6339a"    # loud promo button (rare) and code emphasis
  highlight-pink-soft: "#fb64b6"  # syntax / decoration on dark panels
  highlight-sky: "#74d4ff"     # syntax / decoration on dark panels
  code-bg-dark: "#0b1120"      # dark editor windows (approximate; translucent white 10% layers on top)
  code-text: "#f8fafc"
  code-token-muted: "#cad5e2"
font:
  heading: "Inter (variable) -> free substitute: Inter from Google Fonts"
  body: "Inter -> free substitute: Inter, fallback system-ui"
  mono: "IBM Plex Mono -> free substitute: IBM Plex Mono from Google Fonts, fallback ui-monospace"
type-scale-px: [12, 13, 14, 16, 17, 18, 20, 24, 30, 36, 40, 60]
weights: [400, 500, 600, 700]
line-height: { body: 1.5 (24px at 16px), heading: 1.0 for display sizes, 1.2 for 30px page titles, lead: 1.55 (28px at 18px) }
radius-px: { small: 4, medium: 8, large: 16, pill: 9999 }   # 12, 24 and 32 also appear for cards and large buttons
spacing-px: [2, 4, 6, 8, 10, 12, 16, 24, 32]
max-content-width-px: 1280   # marketing; docs article column is narrower (about 700)
shadow: { card: "0 0 0 1px rgba(3,7,18,0.10)", popover: "0 0 0 1px rgba(3,7,18,0.10) plus soft large blur" }
```

## Feel
Quiet, editorial and engineered. Huge light-to-regular weight headlines with strong negative tracking sit on a nearly empty white canvas, framed by faint guide lines and hairline outlines instead of heavy boxes. Sharp pops of pink and sky blue appear only inside dark code and preview windows, so the page itself stays almost monochrome.

## Colour use
Light mode is dominant: white background, near-black text (about 90% of text), slate greys for supporting copy. Surfaces are made by laying very low-alpha near-black (2.5%, 5%) over white rather than by naming new greys. Borders are 1px rings made with box-shadow at 5-20% alpha. Black is the only action colour; pink is a rare attention colour (a single promotional button) and, with sky blue, colours tokens in code samples. Dark panels (code editors, device mockups) use a deep blue-black with white overlays at 10-20% alpha for inner chrome. A dark theme exists on the site but light is the default seen.

## Type
Hero headline is 60px, weight 400, line-height 1.0, letter-spacing about -3px (-0.05em), balanced wrapping. Section headings are 40px, weight 500, -2px tracking, line-height 1.0. Docs page titles are 30px/500 with -0.75px tracking; docs h2 are 18px/600 with about -0.025em. Card titles are 16px/600. Lead paragraph is 18px/500 in muted slate. Sidebar group labels are tiny: 12px, weight 500, wide +1.2px tracking, muted grey (title-case in the observed page). Inline code is 14px/500 in the mono face; code blocks 13-14px with 20-24px line height. Prose measure stays near 60-70 characters.

## Layout
Marketing pages centre a content column around 1280px with generous vertical gaps between sections and visible thin vertical and horizontal guide lines forming a faint grid, with small mono annotations in the margins. First screen: slim top bar (logo and version pill left, search pill and text links right), then a very large headline, a muted lead paragraph with inline code chips, a black pill CTA beside a search field, and below the fold a dark code window beside a phone-like preview. Docs use a left sidebar of grouped links, a centre article and a right on-this-page rail. On mobile the sidebar collapses into a menu and headlines scale down.

## Components
- Primary button: solid black, white 14px/600 label, padding 8px 16px, fully rounded (32px+). Secondary: translucent near-black tint (2-5%) pill with dark text, often with a keyboard hint chip.
- Promo button: pink fill, white 14px/700 label, radius 8px, padding 8px 12px.
- Search trigger: pill with 2-5% tint, small shortcut glyphs (Cmd/Ctrl K), 16px text.
- Version badge: small pill, 12px/500, 5% tint, radius 16px, with a tiny chevron.
- Cards and panels: 12-16px radius, 1px translucent ring, no heavy shadow.
- Code blocks: dark, 8px radius, 12px padding, window-dots header or filename tab (4px radius, 10% white tint), mono text, pink/sky/white token colours.
- Inline code: mono 14px, weight 500, no heavy background; in marketing lead text it appears in sky/blue-tinted mono.
- Links in nav: plain text, no underline, small and dark; hover changes to a subtle shade.

## Motion
Transitions are the default short "all" transitions on buttons and links (colour and background fades). No dramatic scroll animation observed; the hero code window and preview feel static and polished.

## Do / Don't
- Do keep the page nearly monochrome: white, near-black, slate greys; use colour only inside code or preview panels.
- Do set display headlines large with negative letter-spacing and line-height near 1.
- Do build edges from 1px translucent rings and low-alpha tints, not opaque grey borders or big shadows.
- Do make primary buttons black pills with white 600-weight labels.
- Do use a mono face for code, annotations and inline class names.
- Don't use more than one saturated accent per view outside code windows.
- Don't use heavy drop shadows, gradients on the page background or rounded-square primary buttons.
- Don't set body text in pure grey below #6a7282 on white.
