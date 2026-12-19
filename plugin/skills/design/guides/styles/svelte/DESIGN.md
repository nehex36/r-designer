---
name: Svelte style notes
description: A warm, editorial and slightly playful framework site that pairs a bookish serif voice with one vivid orange-red accent on near-white pages, with glossy 3D illustrations as the only loud element.
observed_from: https://svelte.dev, https://svelte.dev/docs/svelte/overview
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Svelte. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Svelte: style notes

## Tokens

```yaml
color:
  background: "#ffffff"     # main page background
  surface: "#fafafa"        # subtle panels (alt: "#fdfdfd")
  surface-strong: "#f2f2f2" # light grey blocks, chips
  text: "#262626"           # body text
  text-heading: "#141414"   # headings, near-black
  text-muted: "#666666"     # bylines, secondary labels
  text-faint: "#808080"     # placeholders, tertiary
  border: "#ebebeb"         # hairlines
  accent: "#d43008"         # links, nav highlights, calls to action (orange-red)
  accent-hover: "#a82606"   # suggested darker step (not measured)
  inverse-surface: "#262626"  # dark badges / code-preview panels, white text on top
font:
  heading: "DM Serif Display, Georgia, serif -> free substitute: DM Serif Display (Google Fonts)"
  body: "EB Garamond, Georgia, serif -> free substitute: EB Garamond (Google Fonts)"
  ui: "Fira Sans, -apple-system, sans-serif -> free substitute: Fira Sans (Google Fonts)"
  mono: "Fira Mono, monospace -> free substitute: Fira Mono (Google Fonts)"
type-scale-px: [10, 14, 16, 18, 20, 22, 24, 54]
weights: [400, 500]
line-height: { body: 1.5, heading: 1.2 }
radius-px: { small: 2, medium: 4, large: 8, pill: 9999 }   # avatars are 50% circles
spacing-px: [8, 10, 20, 48]
max-content-width-px: 1200
shadow: { card: "none to very soft", popover: "soft diffuse, low opacity" }
```

## Feel
A framework site that reads like a well-set magazine rather than a developer console. Big serif headlines in lowercase-leaning, friendly phrasing sit on a mostly white canvas, interrupted by a glossy 3D hero illustration in orange and grey. Restraint is the rule: one accent colour, two serifs, almost no boxes or shadows.

## Colour use
White dominates, roughly nine-tenths of the page. Near-black (#141414) is for headlines and #262626 for body copy. The orange-red (#d43008) is the only chromatic colour in the UI and appears on links, the primary call to action text, nav and sidebar items, and icon strokes; it is by far the most frequent non-neutral colour in the DOM. Greys (#666, #808080) carry bylines and meta text; #ebebeb draws hairlines. A dark #262626 chip with white text is used for small labels (such as a part-of-speech tag). The site also offers a dark theme through a toggle; it inverts the same variables (background, foreground, border) while keeping the accent.

## Type
Headlines use a high-contrast display serif at 54px for page titles and section titles, 24px for sub-headings, weight 500, line-height about 1.2, normal tracking, sentence or lowercase casing. Body prose on the landing page is a classical old-style serif at 22px with 1.5 line-height; in docs it drops to 18px (using a Georgia-like serif). Navigation, sidebar, buttons and labels use a humanist sans at 16px. Code is a monospace at 14px with 1.7 line-height. Reading measure stays around 60 to 70 characters, with docs main column about 1000px including gutters.

## Layout
Content is capped at about 1200px and centred, with a 48px side gutter in the top bar and sidebar. The home page opens with a wide hero: a big two-line headline and a small uppercase accent-coloured call to action at left, a large 3D illustration extending to the right and bleeding to the edges. Below are generous, unboxed sections: a phonetic title with a small dark badge, short serif paragraphs beside screenshots, then logo and avatar walls. Docs use a three-part frame: slim top bar, left sidebar tree, central article. On narrow screens the sidebar collapses into a menu and the hero stacks.

## Components
- Top bar: white, logo and wordmark at left, text links (Docs, Playground, Tutorial, Packages, Blog) in the sans at 16px, some with small chevrons; right side holds a rounded search field with a keyboard hint and small icon buttons (social, theme, font toggle).
- Primary call to action: a plain text link in accent colour, uppercase, with an arrow, no fill, no border.
- Menu items and icon buttons: transparent, 2px to 4px radius, 10px padding; hover reveals a faint background.
- Avatars: circles (50% radius), small.
- Code blocks: 4px radius, light panel, 14px Fira Mono, syntax coloured; inline code similar to body size with a light chip.
- Links in prose: same dark text colour as surrounding copy, with accent emerging in nav and call-to-action usage.
- Tags: small dark rectangles, white text, tight padding, slight radius.
- Footer: quiet, text-only link columns on white.

## Motion
Transitions are the generic "all" kind on links and buttons (colour and background fades). The hero illustration is the visual motion centrepiece; otherwise the page is calm, with no heavy scroll animation.

## Do / Don't
- Do use a display serif for headlines and an old-style serif for body; keep sans only for UI chrome.
- Do keep one accent (#d43008) and use it for links and calls to action only.
- Do let white space and big type carry structure; avoid cards with heavy borders or shadows.
- Do keep corners small (2 to 4px) and avatars circular.
- Do use a single glossy, high-quality illustration as the hero focal point.
- Don't add gradients, extra accent hues or filled bright buttons to the UI chrome.
- Don't set body copy in a sans or in bold weights; stay at 400 and 500.
- Don't crowd the layout beyond 1200px or shrink body below 18px.
