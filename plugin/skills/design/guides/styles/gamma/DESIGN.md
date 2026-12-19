---
name: Gamma style notes
description: An airy, friendly marketing look with a deep night-sky blue hero, crisp white sections, saturated cobalt actions and generously rounded pill controls.
observed_from: https://gamma.app, https://gamma.app/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Gamma. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Gamma: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # main page background (content sections)
  surface: "#FFFFFF"           # cards, panels, on white or on pale blue bands
  surface-tint: "#EBF3FE"      # pale blue bands / chips
  surface-tint-strong: "#D0E6FE"  # pale blue borders, secondary button outline
  text: "#38383C"              # body text (dominant by far)
  text-strong: "#262527"       # card headings, small bold titles
  text-muted: "#66666B"        # captions, fine print
  text-disabled: "#8B8B90"     # inactive toggle labels
  heading-navy: "#002253"      # large headings on white, secondary button text
  border: "#DFDFE0"            # hairline dividers, toggle outlines
  accent: "#0858F7"            # links, outlined buttons, highlights
  accent-hover: "#0740DF"      # deeper cobalt for hover/pressed (observed on link text)
  accent-solid: "#0540AD"      # filled primary button in the nav
  accent-light: "#63ACF7"      # light sky blue, plan highlights
  success: "#3CAA3C"           # check marks in plan lists
  success-tint: "#E2F7E1"      # pale green badge background
  on-dark: "#FFFFFF"           # text on the hero (body copy at ~92% white)
  warm-white: "#FAF9F5"        # text on dark plan cards
font:
  heading: "ESBuild (geometric display sans) -> free substitute: Plus Jakarta Sans or Poppins"
  body: "PPMori (neo-grotesque sans) -> free substitute: DM Sans or Inter"
  mono: "none observed"
type-scale-px: [12, 14, 16, 18, 20, 24, 30, 36, 48, 72]
weights: [400, 500, 600, 700, 800]
line-height: { body: 1.5, heading: 1.0 }
radius-px: { small: 6, medium: 12, large: 24, pill: 9999 }
spacing-px: [4, 8, 12, 16, 20, 24, 32, 48]
max-content-width-px: 1300
shadow: { card: "0 4px 6px -1px rgba(0,0,0,.10), 0 2px 4px -1px rgba(0,0,0,.06)", popover: "0 20px 25px -5px rgba(0,0,0,.10), 0 10px 10px -5px rgba(0,0,0,.04)" }
```

## Feel
Optimistic and soft: a deep indigo-to-blue starry hero with floating illustrated creatures gives way to bright white pages with navy headlines. Everything is rounded and friendly, with big tight-tracked display type and a single saturated cobalt for action. It feels like a consumer creative tool rather than enterprise software.

## Colour use
White dominates below the hero (roughly 80% of surfaces), with text in a slightly cool charcoal. Navy is reserved for large headlines and secondary button labels; cobalt for links, outlined buttons and emphasis. Pale blue (#EBF3FE / #D0E6FE) forms bands, chips and button outlines. The first screen is a dark navy-to-blue gradient photo-like backdrop with white text. Green is used only for tick marks and small success badges. One theme (light) with a dark hero; no dark mode observed.

## Type
Headlines use a rounded geometric display face at 48 to 72px, line-height equal to the font size (about 1.0) and negative tracking (-0.02em). Weights vary by context: 600 in the hero, 400 for very large statement headings, 800 on pricing titles. Body is a clean grotesque at 16px/24px, weight 500 (a touch heavier than usual), 18px/27px for hero lead copy. Small print is 12 to 14px. Sentence case everywhere; no uppercase labels, small section titles are bold 14px.

## Layout
Content is centred, up to about 1300px wide, with narrower text columns (512 to 896px) for copy. The hero is a single centred column: huge headline, short lead paragraph, one white pill button, and a row of slightly rotated preview cards peeking in at the bottom. Sections are tall with generous vertical space and large 48px headings. Pricing uses side-by-side plan cards under a tab/segmented control (Individual / Business) and a monthly/annual toggle. Gaps are mostly 8, 16, 20 and 32px. Mobile collapses to one column.

## Components
- Nav: transparent over the hero with white 16px labels (weight 500), logo left, language, login and a filled cobalt "start" pill on the right. Items have 16px side padding and 24px radius hit areas.
- Primary button (nav): solid #0540AD, white text, 0 32px padding, 24px radius, about 40px tall.
- Hero button: white fill, navy semibold 18px text, pill radius, pale blue 1px border and faint white shadow.
- Secondary button: transparent, 1px cobalt border and cobalt text, 24px radius, 40px tall.
- Toggle chips: 32px tall pills, active one navy text, inactive grey; segmented tabs 48px tall with 8px top corners.
- Cards: white, 12px radius, 24px padding, soft large blue-tinted diffuse shadow, often with a hairline white border; preview thumbnails in the hero have 12 to 24px radius.
- FAQ rows: 48px tall, 6px radius, charcoal text, accordion style.
- Links: cobalt, no underline until hover.
- Footer: not measured in detail.

## Motion
Mostly decorative: the hero has slowly drifting illustration elements. UI elements showed no declared transitions in measurement, so interactions are near-instant colour changes.

## Do / Don't
- Do use white pages with navy headlines and charcoal body, and keep cobalt as the only strong action colour.
- Do round everything: 24px for buttons and large panels, 12px for cards, pills for hero calls to action.
- Do set big headlines tight (line-height 1, about -0.02em tracking).
- Do keep one primary call to action per screen, repeated in the nav.
- Do use diffuse, low-contrast shadows rather than borders to lift cards.
- Don't use uppercase tracking labels or monospace type.
- Don't add extra accent hues; green is for confirmations only.
- Don't use sharp corners or heavy dark borders.
