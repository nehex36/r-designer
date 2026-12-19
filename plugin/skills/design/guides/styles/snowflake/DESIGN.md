---
name: Snowflake style notes
description: A clean, airy, white-dominant enterprise look with a single bright sky-blue accent, very heavy geometric headlines and fully rounded pill buttons.
observed_from: https://www.snowflake.com/en/ ; https://www.snowflake.com/en/product/platform/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Snowflake. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Snowflake: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"       # main page background (dominant)
  surface: "#F6F9FA"          # alternate section bands, cards
  surface-alt: "#F4F5F7"      # neutral grey band / card fill
  surface-tint: "#F8FAFD"     # very faint blue-white panels
  surface-light-blue: "#D4F0FA" # soft blue highlight chips and panels
  text: "#000000"             # headings and body (pure black is the norm)
  text-ink: "#1E252F"         # secondary dark ink for card copy
  text-slate: "#3B4757"       # dark slate for supporting copy
  text-muted: "#535862"       # captions, descriptions (also #666666 in places)
  border: "#D5DAE4"           # hairline input and card outlines
  accent: "#249EDC"           # main action and highlight colour (sky blue)
  accent-hover: "#1B7FB4"     # assumed darker step for hover (not measured)
  accent-on: "#FFFFFF"        # text on accent fills
  success-green: "#00A67D"    # small green accents / tags
  night: "#031823"            # deep navy used as translucent dark overlay (80%)
  banner: "#000000"           # thin announcement bar above nav
font:
  heading: "Texta (geometric sans, very heavy) -> free substitute: Montserrat 800/900 or Nunito Sans 800"
  body: "Lato -> free substitute: Lato (available on Google Fonts)"
  mono: "not observed on the pages visited -> ui-monospace, Menlo, Consolas"
type-scale-px: [10, 12, 14, 16, 18, 20, 22, 32, 48, 56, 60]
weights: [400, 700, 800, 900]
line-height: { body: 1.5 (21px on 14px), heading: 0.9-1.0 (50px on 56px, 44px on 48px, 32px on 32px) }
radius-px: { small: 4, medium: 8, large: 12, pill: 45 }
spacing-px: [8, 16, 32, 48]
max-content-width-px: 1408
shadow: { card: "0 0 1.5px rgba(0,0,0,.16), 0 10px 8px -7px rgba(0,0,0,.06)", popover: "soft multi-layer grey-blue drop shadow, 0 2px+ offset, ~25% grey-blue" }
```

## Feel
Open, bright and confident. Large white fields, near-black headlines set extremely heavy and tightly leaded, and one saturated sky-blue used for actions and for emphasis words inside headlines. Everything interactive is a rounded pill, which softens the otherwise corporate, technical subject. Light-blue and grey tinted bands break up long pages without ever feeling dark.

## Colour use
- White covers most of the page; very pale blue-grey (#F6F9FA, #F4F5F7, #F8FAFD) alternates as section backgrounds.
- Sky blue #249EDC is the single accent: filled primary buttons, outlined secondary buttons, a second-line highlight in the hero headline, some section h2s, icon strokes and link emphasis.
- Black is the text colour for headings and most body copy; greys (#535862, #666) and slate (#3B4757) handle captions and card descriptions.
- A pale blue (#D4F0FA) and a small green (#00A67D) appear sparingly as tags or diagram highlights.
- Dark moments are limited to a black announcement strip at the very top and translucent deep-navy overlays on media tiles. No dark theme was observed on the pages visited.

## Type
Headlines use a geometric sans at weight 900 for the h1 (48 to 56px) with leading under 1 (tight, nearly stacked lines), and 700 for h2/h3 at 32px with 1.0 leading. Card titles (h4) are about 22px at 800 with a 24px line. Body and UI text use a humanist sans (Lato) at 14 to 16px, weight 400, line height around 1.5. Button labels are bold (800), often rendered in uppercase for secondary "contact" style buttons and sentence case elsewhere. Letter-spacing stays at normal. Headlines are short, centred in the hero, and broken across two lines with the second line in accent blue.

## Layout
Content sits in a wide container up to about 1408px with 48px side padding in the header. The hero is centred: small pill-shaped announcement chip, two-line headline, one short paragraph, then two pill buttons side by side, followed by a pale background illustration with diagram nodes. Sections stack with generous vertical space and alternate white and pale tint. Cards sit in 3 or 4 column grids and collapse to one column on narrow screens; the navigation collapses to a menu icon.

## Components
- Primary button: filled #249EDC, white bold text, 1px blue border, fully rounded (radius about 45px), padding 8x16 (small) or 16x32 (large), 14 or 16px text.
- Secondary button: transparent with 1px blue border and blue text, same pill shape and sizing.
- Text/utility buttons (sign in): no fill, bold, pill radius.
- Navigation: white bar, logo at left, text items with small chevrons for mega menus, globe and search icons, then an outlined "contact" pill and a filled "start for free" pill at right. A black announcement strip with white small text sits above.
- Cards: white or pale-tint fill, radius 8 to 12px, hairline border or a very light shadow, title in heavy sans, grey description.
- Chips/tags: pill-shaped, small 12px text, pale blue or white fill.
- Cookie banner: floating white rounded panel at bottom with a dark pill "accept" and a grey pill "reject".
- Footer: not examined in detail.

## Motion
Elements declare an "all" transition (default easing), implying quick colour and shadow fades on hover. The hero background diagram appears to carry subtle ambient animation. No heavy parallax observed.

## Do / Don't
- Do keep pages mostly white with pale blue-grey section bands.
- Do use #249EDC as the only strong colour and reserve it for actions and one highlighted headline line.
- Do make every button a fully rounded pill with bold labels.
- Do set headlines very heavy (800/900) with tight line height, and body in a lighter humanist sans.
- Do use 8, 16, 32, 48px spacing steps and a wide 1408px container.
- Don't use sharp-cornered buttons or heavy drop shadows; cards stay flat or barely lifted.
- Don't introduce a second saturated accent; green and light blue are small supporting touches only.
- Don't go dark-themed for general content; dark is for the top strip and overlays only.
