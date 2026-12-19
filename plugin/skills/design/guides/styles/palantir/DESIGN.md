---
name: Palantir style notes
description: A stark, monochrome enterprise look with full-bleed dark photography, huge tightly tracked light-weight headlines, square corners and a near-black ink on white palette.
observed_from: https://www.palantir.com/ ; https://www.palantir.com/platforms/foundry/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Palantir. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Palantir: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # main page background on inner pages
  surface: "#F3F3F3"          # light panels, tiles
  surface-alt: "#EFEFEF"      # secondary light grey
  surface-dark: "#1E2124"     # dark sections, filled buttons
  text: "#1E2124"             # body and headings on light (near-black, faintly cool)
  text-navy: "#1E1F2B"        # alternate ink, dark navy-black, used on the home page and banner
  text-muted: "#666666"       # captions, secondary copy
  text-on-dark: "#FFFFFF"
  border: "#AAAAAA"          # hairlines, outlined controls
  border-faint: "#F7F7F7"
  accent: "#1E2124"           # the main action colour is simply the ink colour (filled black button)
  accent-hover: "#FFFFFF"     # hover inverts: white fill with dark text (and the reverse)
  overlay-glass: "rgba(255,255,255,0.2)"  # translucent chips over photography
  banner: "#1E1F2B"           # thin announcement bar at the top
font:
  heading: "Alliance No.2 (grotesque sans) -> free substitute: Inter Tight or Archivo"
  body: "Alliance No.1 (grotesque sans) -> free substitute: Inter or Helvetica Neue / system-ui"
  mono: "not observed"
type-scale-px: [10, 15.75, 16, 18, 20, 30, 34, 48, 50, 80, 100]
weights: [400, 700]
line-height: { body: 1.4 (18px -> 25px; 16px -> 22.9px), heading: 1.0-1.15 }
radius-px: { small: 0, medium: 0, large: 0, pill: 0 }
spacing-px: [10, 14, 19, 20, 50, 100]
max-content-width-px: 1004   # widest content column measured at a 1024px viewport; layout is largely fluid
shadow: { card: "0 2px 4px rgba(0,0,0,0), 0 7px 14px rgba(50,50,93,0.1)", popover: "0 2px 10px rgba(0,0,0,0.1)" }
```

## Feel
Austere and confident: almost no colour, no rounded corners and no decoration beyond photography. Cinematic, desaturated full-screen imagery sits under oversized, light-weight, tightly tracked headlines, so it reads as institutional and serious rather than friendly. The only "ornament" is typographic: arrow glyphs and small uppercase labels.

## Colour use
Palette is effectively greyscale plus one near-black ink. White pages dominate inner product pages; the home page opens on a dark, full-bleed photo with white text, and dark ink sections (#1E2124 / #1E1F2B) alternate with white or very light grey (#F3F3F3) bands. Grey #666 is for secondary copy and #AAA for thin borders. There is no saturated brand accent; emphasis comes from inversion (black fill vs white fill), not hue. Default browser blue appears on unstyled links only and should not be copied.

## Type
One grotesque sans family in two optical cuts. Display headlines are very large (100px hero, 80px and 50px section titles), regular weight, line-height about 1.0-1.15 and negative letter-spacing (about -2% of size: -2px at 100px, -1px at 50px, -1.7px at 34px). Mid headings are 34px with 36-40px leading. Body is 16-18px at weight 400 with about 1.4 line height. Weight 700 is rare (small labels such as dialog titles). Tiny 10px uppercase text is used for meta labels and external-link tags (for example "label ↗"). Nav items are large (18px, and 34px in the full-screen menu). Line length stays moderate, with copy blocks roughly 500-700px wide.

## Layout
Full-width sections with generous vertical padding (about 100px top and bottom), stacked into long scrolling pages (one product page measured about 9000px tall). First screen: a thin dark announcement bar, then a full-viewport hero image or video with a small translucent header (logo left, white outlined "Get Started" button, search and menu icons right). A circular down-arrow and a pause control sit at the bottom corners of the hero. Navigation opens as a full-screen dark overlay with big stacked links and "↳" indented sub-items. Content is mostly left-aligned in a wide column with asymmetric text/image splits; on narrow screens everything collapses to one column.

## Components
- Primary button: square corners, 1px solid #1E2124, #1E2124 fill, white text, 16px, padding about 14px 19px.
- Secondary/outlined button: white fill, dark text, same 1px dark border, about 10px padding; inverts on hover.
- Icon buttons (search, menu): small square outlined boxes with 1px border, no radius.
- Text links: inherit ink colour, no underline by default, colour fade on hover (about 0.25s); a "↗" or "↳" arrow glyph marks external or child links.
- Cards: no border, no radius, no shadow; just image plus white caption text over a dark tint; press-quote tiles show outlet and date in small text.
- Banner: thin bar in #1E1F2B with white text and one underlined link, close "x" at right.
- Cookie dialog: white panel with a 0 2px 10px rgba(0,0,0,0.1) shadow, bold 15.75px heading.
- Footer: dark, white text, small uppercase meta links.

## Motion
Restrained. Colour and background-colour transitions of 0.25s ease-in-out on links and buttons; some 0.35s ease-in-out on larger elements. Hero media autoplays (with a visible pause control). No bouncy or playful easing.

## Do / Don't
- Do keep corners square everywhere (radius 0), buttons included.
- Do use near-black #1E2124 and white as the only primary colours; add grey only for secondary text and hairlines.
- Do set display headlines huge, regular weight and tightly tracked (about -2% letter-spacing).
- Do lead with a full-bleed, desaturated photograph and white overlaid text.
- Do indicate links with arrow glyphs (↗, ↳, ↖) rather than underlines or colour.
- Don't add gradients, rounded pills, bright accent colours or heavy shadows.
- Don't use bold for headlines; reserve 700 for tiny labels.
- Don't crowd sections: keep roughly 100px vertical padding between bands.
