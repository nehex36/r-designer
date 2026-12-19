---
name: Loom style notes
description: A friendly, airy light-mode product site with a single confident blue, big centred bold headlines, fully rounded pill buttons and soft pale-blue panels.
observed_from: https://www.loom.com, https://www.loom.com/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Loom. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Loom: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # home page canvas
  background-alt: "#F8F8F8"    # pricing page canvas, neutral grey
  surface: "#FFFFFF"           # cards, panels on tinted sections
  surface-tint: "#E9F2FE"      # pale blue: secondary buttons, feature panels, banner
  surface-tint-strong: "#CFE1FD" # deeper pale blue chips and highlights
  text: "#292A2E"              # body text
  text-heading: "#101214"      # near-black headings
  text-muted: "#7D818A"        # small captions, skip links
  border: "#F1F0F3"            # card outline (very light)
  border-strong: "#E4E2E7"     # dividers
  accent: "#1868DB"            # main action colour, links
  accent-hover: "#1558BC"      # slightly darker blue
  accent-dark: "#123263"       # deep navy used in dark feature areas
  accent-light: "#8FB8F6"      # blue text on dark backgrounds
  ink-button: "#101214"        # black pill for secondary-prominent CTA
  purple-tint: "#F8EEFE"       # lilac panel
  purple: "#BF63F3"            # illustration/accent purple
  green: "#82B536"             # small illustrative accent
font:
  heading: "Charlie Display (custom geometric-humanist sans) -> free substitute: Plus Jakarta Sans or Nunito Sans"
  body: "Charlie Text (custom sans) -> free substitute: Inter or system-ui"
  mono: "none observed -> ui-monospace"
type-scale-px: [11.6, 13, 14.6, 16, 17.6, 20.8, 23, 26, 34, 46]
weights: [400, 700]
line-height: { body: 1.5, heading: 1.03-1.15 }
radius-px: { small: 8, medium: 12, large: 44, pill: 9999 }
spacing-px: [4, 8, 12, 16, 24, 32, 56, 90]
max-content-width-px: 1350
shadow: { card: "0 2px 6px rgba(0,0,0,.04), 0 5px 18px rgba(0,0,0,.06), 0 24px 83px rgba(0,0,0,.10)", popover: "0 15px 50px rgba(0,0,0,.25)" }
```

## Feel
Open, optimistic and uncluttered. A white page, one saturated blue, and heavy rounded headlines make it feel like a consumer app rather than enterprise software. Everything clickable is a pill. Large product screenshots float with very soft, wide, low-opacity shadows.

## Colour use
White (or very light grey on pricing) dominates, with near-black text. Blue #1868DB is reserved for primary buttons, links and key emphasis; on pricing it also carries many text elements. Pale blue tints fill secondary buttons, the announcement strip and feature panels. Lilac and green appear only in small illustrative touches. A deep navy and a black pill appear in dark or high-contrast feature blocks. Light mode only was observed.

## Type
Headings are bold, tight (line-height about 1.03 to 1.15), normal letter-spacing, near-black, and mostly centred on the home page: h1 about 46px, h2 34px, h3 26px. Body is regular 16px/24px in a softer charcoal. Most UI text is about 14.6px; tiny labels are 11.6px bold. Sentence case throughout, short punchy lines, narrow centred paragraphs of roughly 60 characters.

## Layout
Content sits within about 1350px and is centred. The first screen is a stacked, centred hero: headline, one-sentence subline, then two pill buttons side by side, then a large rounded product image peeking up from the fold. Thin full-width blue banner above it. Sections have generous vertical air (56 to 90px gaps) and alternate white with pale-tint panels. Pricing uses three equal outlined cards with very large radius. Mobile collapses nav to a hamburger and keeps the centred stack.

## Components
- Primary button: blue fill, white text, fully round, padding about 15px 22px (compact 7px 15px in nav), text 14.6px, bold in hero.
- Secondary button: pale-blue fill #E9F2FE, black text, same pill shape; optional leading icon.
- High-contrast button: black fill, white text, pill.
- Nav: logo left, text "Sign in" as ghost pill, primary and secondary pills right, hamburger menu.
- Cards: 1px very light border, radius about 44px, 32px padding, transparent or white; media tiles use 12px to 36px radii.
- Announcement bar: solid blue, small white centred text, close icon.
- Cookie banner: white sheet, bottom-left, small text and stacked buttons.

## Motion
Transitions default to "all" with short eases; hover shifts button fill slightly. No heavy animation noticed beyond product video previews.

## Do / Don't
- Do use one blue for all primary actions and links.
- Do make every button a full pill; never square corners on buttons.
- Do keep headings bold, tight and centred in hero areas.
- Do use pale blue tints for secondary surfaces rather than grey borders.
- Do give large screenshots wide, faint, layered shadows.
- Don't introduce additional saturated colours beyond small purple or green illustration touches.
- Don't use uppercase or wide letter-spacing.
- Don't pack sections tightly; keep big vertical gaps.
