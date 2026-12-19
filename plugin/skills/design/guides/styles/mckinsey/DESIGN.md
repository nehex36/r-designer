---
name: McKinsey & Company style notes
description: A dark-navy, editorial corporate look that pairs a light, elegant serif for big headlines with a clean humanist sans for everything else, accented by a single electric blue and flat square-cornered controls.
observed_from: https://www.mckinsey.com, https://www.mckinsey.com/capabilities/quantumblack/how-we-help-clients
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by McKinsey & Company. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# McKinsey & Company: style notes

## Tokens

```yaml
color:
  background: "#031119"        # deepest page/hero background on dark sections (very dark teal-black)
  background-navy: "#051C2C"   # main dark navy for hero bands and feature blocks
  surface: "#FFFFFF"           # light sections, cards, header bar, modals
  surface-alt: "#F0F0F0"       # grey panels, card tiles, skip-link bar (also #F5F5F5, #E6E6E6 for subtle steps)
  text: "#333333"              # body text on light backgrounds
  text-strong: "#000000"       # headings and button labels on white
  text-on-dark: "#FFFFFF"      # all text on navy
  text-muted: "#757575"
  border: "#D0D0D0"            # hairline dividers on light
  accent: "#2251FF"            # electric blue: primary buttons, links, focus
  accent-hover: "#1A3FCC"      # slightly deeper blue (estimated; hover not measured)
  accent-cyan: "#00A9F4"       # bright sky blue, used sparingly in graphics/highlights
  accent-deep: "#042A76"       # deep royal navy-blue for secondary bands
  overlay-glass: "rgba(255,255,255,0.15)"  # translucent chips over imagery
font:
  heading: "Bower (a light serif) -> free substitute: Newsreader or Source Serif 4 at weight 300, fallback Georgia"
  body: "McKinsey Sans (a clean humanist sans) -> free substitute: Source Sans 3 or Hind, fallback Helvetica Neue / Calibri"
  mono: "none observed"
type-scale-px: [16, 18, 20, 24, 28, 32, 36, 44, 64]
weights: [300, 400, 500]
line-height: { body: 1.5, heading: 1.2 }
radius-px: { small: 0, medium: 0, large: 0, pill: 0 }
spacing-px: [8, 16, 24, 48]
max-content-width-px: 1440
shadow: { card: "none", popover: "0 3px 15px rgba(0,0,0,0.4)" }
```

## Feel
Confident and quiet. Big light-weight serif headlines float on deep navy fields, with lots of empty space and a sober, journal-like tone. The only loud thing is a single saturated blue used for calls to action. Everything is square-edged and flat: no rounded corners, almost no shadows.

## Colour use
Hero and feature bands are dark navy (#051C2C, with #031119 for the darkest areas), roughly half of the first screens; content below alternates with white and pale grey (#F0F0F0) bands. Body text is dark grey on white and pure white on navy. The electric blue #2251FF is reserved for primary buttons, in-text links on light areas and focus states; cyan and deep blue appear only as small graphic accents. Borders are very light grey hairlines or invisible. Both light and dark sections coexist on one page; there is no separate dark mode toggle.

## Type
Page titles use the serif at 64px with a 1.2 line height and a light 300 weight; sub-headings in the serif step down to 28-36px, also light. Big hero statements reach 44px. Small section labels are sans, 16px, medium weight, UPPERCASE with about 1.2px (0.075em) letter-spacing. Body copy is the sans at 16px/24px in weight 300 (light); lead paragraphs and links go to 18-20px. Emphasis is by weight 500, rarely bold. Headline lines are short, with generous space above them.

## Layout
Content sits in a centred column capped near 1440px, with wide side gutters at desktop. Sections are full-bleed colour bands stacked vertically with about 48px vertical padding at minimum. The first screen is a dark band: slim top bar (menu icon, wordmark, search, sign-in/subscribe) and a large serif headline with a short sans line and a button beneath. Cards sit in grids of image tiles with text on pale grey or dark panels. On narrow screens the nav collapses to a hamburger and columns stack.

## Components
- Primary button: blue #2251FF fill, white text, 18px sans weight 400, padding 8px 24px, 0 radius, 1px border matching its fill.
- Secondary button: white fill, black text, same size and padding, square corners; used on dark heroes.
- Links: inline links are blue on light, white on navy, 16-20px, often with arrow glyphs; "learn more" links are 16px weight 500.
- Navigation: white or transparent top bar with a hamburger on the left, wordmark, and search icon plus small text links on the right.
- Cards: flat tiles, no border, no radius, no shadow, pale grey (#F0F0F0) or dark navy backgrounds; a small uppercase label (e.g. report/article type) above a medium-weight title.
- Modals (cookie dialog): white panel, small corners none, soft shadow, blue filled primary and outlined secondary buttons.
- Forms: not observed beyond cookie toggles (green on-state switch).
- Footer: dark band with light text links.

## Motion
Minimal. Buttons and links use a quick 0.12s linear transition on colour. No notable scroll animation was observed beyond subtle fades.

## Do / Don't
- Do set large headlines in a light-weight serif; keep body and UI in a clean sans.
- Do use navy as the dominant dark and one electric blue for actions only.
- Do keep corners square (radius 0) and surfaces flat.
- Do use small uppercase, letter-spaced sans labels for section names.
- Do leave generous whitespace and keep line lengths short.
- Don't add rounded pill buttons, gradients or heavy drop shadows.
- Don't use bold serif headlines; keep weight 300.
- Don't introduce a second bright accent colour beside the blue.
