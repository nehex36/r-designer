---
name: Saint Laurent style notes
description: A stark, monochrome luxury storefront where everything is tiny uppercase Helvetica in black on white, letting full-bleed photography and generous empty space carry the brand.
observed_from: https://www.ysl.com/en-en ; https://www.ysl.com/en-en/shop-women/handbags
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Saint Laurent. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Saint Laurent: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"      # main page background on listing pages
  surface: "#F8F7F5"         # warm off-white product tiles / panels (about 30 elements on listing page)
  surface-alt: "#E6E6E6"     # light grey placeholders, image wells, skeletons
  overlay-light: "rgba(255,255,255,0.9)"   # frosted panels, menus over imagery
  overlay-grey: "rgba(239,239,239,0.6)"    # translucent grey chips / bars
  text: "#000000"            # all body, headings, nav, links
  text-on-dark: "#FFFFFF"    # text over the black home hero and dark banners
  text-muted: "#000000 at reduced opacity"  # the site avoids grey text; hierarchy comes from weight and size
  border: "#000000"          # hairline 1px rules and underlines
  border-soft: "#F2F2F2"     # rare light divider
  accent: "#000000"          # primary action is black fill / black underline
  accent-hover: "#FFFFFF on #000000 inversion"  # hover is expressed by inversion or underline, not a new hue
  alert: "#FF0000"           # pure red, used sparingly for sale / status / error text (about 60 elements)
font:
  heading: "Helvetica (custom Reg and Bold cuts, falls back to Helvetica/Arial) -> free substitute: Arimo or system Helvetica/Arial"
  body: "Helvetica Regular -> free substitute: Arimo, 'Helvetica Neue', Arial"
  mono: "none"
type-scale-px: [12, 14, 16]
weights: [400, 700]
line-height: { body: 16px, heading: 16px }
radius-px: { small: 0, medium: 0, large: 0, pill: 0 }
spacing-px: [4, 8, 12, 16, 24, 32, 48]
max-content-width-px: 1440   # content effectively fluid; measured 1009 of 1024 viewport (about 98% width)
shadow: { card: "none", popover: "none" }
```

## Feel
Austere and editorial: a black-and-white site with almost no chroma, no rounded corners, no shadows and one tiny type size. The product and campaign imagery is the only decoration, so the interface reads as a quiet gallery label system. The home page opens on a full-viewport black stage with a centred wordmark and thin white navigation.

## Colour use
Black and white cover about 99% of rendered text: roughly 1800 elements are pure black text on transparent backgrounds, and the rest are white text on black hero areas. The home first screen is solid black with white nav; listing pages are white with a faint warm off-white (#F8F7F5) behind product images and light grey (#E6E6E6) for loading blocks. Translucent white or grey overlays sit on top of imagery. Pure red appears only as a small functional signal. No brand colour, no gradients.

## Type
Everything is set in a single sans (Helvetica family) at 12px, uppercase, normal letter-spacing, 16px line-height. Hierarchy is made only by weight (400 versus 700, bold for the active or selected item) and by occasional 14 or 16px text for body copy in dialogs such as the cookie notice. Headings (h1 to h3) are visually identical to body text: the h1 on a listing page is 12px regular uppercase. Lines are kept short; copy is terse.

## Layout
Fluid, near full-width with small side gutters (about 8 to 16px). Header is a three-part bar: left category links (gifts, women, men, productions), centred wordmark, right utility links (store locator, stores, services, login, search icon), all 12px caps and transparent over the hero. Listing pages use a dense product grid of image tiles (2 columns on mobile, 4 on desktop) with tiny caption lines beneath. Sections are separated by whitespace and full-bleed imagery, not boxes. A fixed consent bar sits at the bottom on first visit.

## Components
- Buttons: rectangular, 0 radius. Primary is solid black with white 12px uppercase label (for example the "accept all" action); secondary is the same size, outlined or plain text with a 1px black rule. Padding about 0 12px with height 40 to 48px. No icons inside text buttons.
- Links: black uppercase 12px, no underline by default; underline or bold marks hover and active.
- Navigation: transparent bar over hero, becomes white with black text on scroll or inside the catalogue. Dropdown mega-menu lists use plain text columns, active item in bold.
- Cards: no border, no shadow, no radius; image on a warm off-white tile, name and price in two small caps lines below.
- Forms: underline-style or square 1px black inputs, 0 radius, 12px text, labels in caps.
- Badges: plain text labels, red for sale or low stock.
- Footer: black or white block of small caps link columns, no decoration.

## Motion
Restrained. Most elements have no transition; interactive ones use about 0.25s (some 0.3 to 0.35s) ease for opacity, colour and menu slide changes. No bounce or parallax apart from imagery and video on the home hero.

## Do / Don't
- Do use one sans face at 12px uppercase with 16px line-height; vary only weight.
- Do keep palette to black, white and the warm off-white tile; add red only for sale or error signals.
- Do keep every corner square (0 radius) and avoid shadows entirely.
- Do let large photography and empty space carry the page; keep UI chrome thin and transparent over imagery.
- Do express hover with inversion (black to white) or underline, never a new colour.
- Don't add accent hues, gradients, rounded buttons, icon-heavy buttons or card borders.
- Don't use big display type for headings; the scale stays 12 to 16px.
- Don't use grey text for secondary information; use weight or position.
