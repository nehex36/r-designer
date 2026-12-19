---
name: Storybook style notes
description: A friendly, rounded developer-tool look that pairs a dark, glowing magenta-to-orange gradient hero with a clean, white, black-text documentation area set in a soft geometric sans.
observed_from: https://storybook.js.org/ ; https://storybook.js.org/docs
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Storybook. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Storybook: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # docs and lower marketing sections
  background-hero: "#0B1030"   # approx. deep navy under the hero gradient (visual estimate)
  surface: "#F8FAFC"           # light panels, code and table wells
  surface-subtle: "rgba(0,0,0,0.04)"  # active sidebar item tint
  text: "#000000"              # docs body and headings on white
  text-secondary: "#2E3338"    # marketing body on light backgrounds
  text-muted: "#73828C"        # captions, meta
  text-muted-strong: "#5C6870"
  text-on-dark: "#FFFFFF"      # hero text; secondary on dark is white at 60% opacity
  border: "#D9E0E6"            # hairlines on white
  border-soft: "#E3E6E8"
  border-on-dark: "rgba(255,255,255,0.3)"   # outline buttons / search on hero
  accent: "#029CFD"            # signature bright sky blue: active nav, links, highlights
  accent-hover: "#0069E0"      # deeper blue, also used for focus ring
  focus-ring: "0 0 0 2px #0069E0, 0 0 0 4px rgba(0,105,224,0.15)"
  hero-gradient-pink: "#E8368F"  # approx., visual estimate; magenta glow in hero top-left
  hero-gradient-orange: "#F26B2A" # approx., orange glow in hero top-right
  purple-glow: "rgba(181,126,229,0.4)"  # decorative ring/shadow
  window-dots: ["#EF4444", "#EAB308", "#22C55E"]  # mock browser window controls
  code-block: "#3F3F46"        # dark zinc panel for command snippets
font:
  heading: "Nunito Sans (self-hosted variable) -> free substitute: Nunito Sans (Google Fonts)"
  body: "Nunito Sans -> free substitute: Nunito Sans (Google Fonts)"
  mono: "system mono stack (ui-monospace, SFMono-Regular, Menlo, Consolas)"
type-scale-px: [8.6, 10.5, 11, 12, 13, 14, 16, 24, 36, 56]
weights: [400, 500, 700]
line-height: { body: 28px on 16px (1.75), heading: 70px on 56px hero (1.25), h1-docs: 40px on 36px, h2/h3: 32px on 24px, small: 20px on 14px }
radius-px: { small: 4, medium: 6, large: 8, pill: 9999 }
spacing-px: [4, 8, 12, 16, 24, 32, 48, 64, 96]
max-content-width-px: 1440   # outer shell; prose column 720; hero copy 920 / 590
shadow: { card: "none or a very faint 1px ring", popover: "0 0 0 1px rgba(255,255,255,0.1) on dark; soft purple glow rgba(181,126,229,0.4) as decorative accent" }
```

## Feel
Approachable and polished rather than austere. The top of the home page is a moody dark canvas lit by magenta and orange glows, with big bold white type and fully rounded pill buttons; scrolling down, the site calms into a plain white, black-text layout. Rounded corners, one soft geometric typeface and a single bright blue accent give it a friendly, product-craft personality.

## Colour use
Dark mode is used on the home hero (and likely header area): navy-to-black base with a pink/orange gradient bloom, all text white, secondary text white at about 60% opacity, outlines white at about 30%. Below it and across the docs the page is pure white with pure black headings and body, light slate wells (#F8FAFC) and hairline borders (#D9E0E6). The sky blue (#029CFD) is rare and meaningful: active sidebar item text, links and highlights, with a deeper blue for focus. Red/yellow/green appear only as mock window dots.

## Type
One family throughout, in bold (700) for headings, regular (400) for text, medium (500) for small UI labels. Hero headline is 56px bold at 1.25 line height, normal letter-spacing, sentence case; section headings repeat that size on marketing pages. Docs use 36px h1, 24px h2/h3, 16px/28px body, prose capped near 720px. Nav and sidebar are 14px bold. Code in system monospace at 14px/20px.

## Layout
Centered shell up to 1440px; narrower columns (590-920px) for hero copy and 720px for docs reading. Hero stacks: small pill badge, huge headline, short paragraph, row of two pill buttons plus install stats, then a tab strip (feature names with a small "new" tag) and a large mock application window peeking in below. Generous vertical rhythm (roughly 64-96px between sections). Docs have a left sidebar and central prose column. Mobile collapses to a single column.

## Components
- Buttons: fully rounded pills, 1px borders, 24px horizontal padding, 16px text at 700. Primary on dark is white fill with dark text; secondary is transparent with a white 1px outline (also holds the install command in mono).
- Search: pill with 12px padding, 1px white-30% border, keyboard hint at the right.
- Nav: lightweight text links, white on dark, with a few external-link arrows; no boxes.
- Sidebar items: 14px bold, 6px radius, 8px horizontal padding; active state is blue text on a 4% black tint.
- Badges: small pills with a faint border and tiny icon.
- Code: dark zinc (#3F3F46) panels for terminals, light wells for inline snippets; 4-6px radius.
- Mock window: rounded 6-8px frame with red/yellow/green dots and a URL pill.
- Focus: two-layer blue ring (2px solid plus 4px 15% halo).

## Motion
Quiet. Colour, background and border transitions at 150ms and some 300ms all-property transitions, using the standard ease (0.4, 0, 0.2, 1). No heavy parallax observed.

## Do / Don't
- Do use one rounded sans family; bold for headings, regular for text.
- Do use pill shapes for primary buttons, search and badges; 4-8px radius for everything else.
- Do keep docs pages pure white with black text and let the blue accent appear only on active or interactive items.
- Do reserve the magenta-orange gradient bloom on a dark navy base for the hero only.
- Do give body text a generous 1.75 line height and cap prose near 720px.
- Don't add heavy drop shadows; rely on hairline borders and faint tints.
- Don't use the blue as a large fill or multiple competing accents.
- Don't use uppercase tracking-heavy labels; keep sentence case and normal letter-spacing.
