---
name: Chase style notes
description: A trustworthy, plain banking look built on white space, deep navy text, one strong royal blue for actions, and a bright blue hero band, all in a friendly humanist sans.
observed_from: https://www.chase.com/ ; https://creditcards.chase.com/ (reached via /personal/credit-cards)
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Chase. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Chase: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # main page background
  surface: "#F6F6F6"           # light grey panels and bands (alt: #F5F7F8)
  surface-tint: "#E8F5FE"      # pale blue highlight panels on product pages
  text: "#101820"              # near-black navy, most text on the home page
  text-body-alt: "#333333"     # body text and h1 on product pages
  text-secondary: "#414042"    # paragraphs, h3, form text
  text-muted: "#676C6F"        # captions, legal, helper text (alt: #686868)
  border: "#8C8E90"            # form field underline; hairlines are lighter greys
  accent: "#0060F0"            # links and primary buttons (alt: #0B6EFD on card pages)
  accent-hover: "#005EB8"      # deeper blue for secondary text buttons and hover
  accent-tint: "rgba(0,94,184,0.08)"  # soft blue fill for secondary button
  brand-navy: "#002E56"        # large light-weight headings on product pages
  night: "#0F1D32"             # dark navy sections and footer-like bands
  success-cta: "#128842"       # green "open an account" call to action
  hero-band: "#0060F0"         # full-width bright blue hero behind white text
font:
  heading: "Open Sans, Helvetica Neue, Helvetica, Arial -> free substitute: Open Sans (Google Fonts)"
  body: "Open Sans, Helvetica Neue, Helvetica, Arial -> free substitute: Open Sans (Google Fonts)"
  mono: "none observed"
type-scale-px: [9, 10.5, 12, 13, 14, 15, 16, 18.7, 24, 32, 36, 42]
weights: [300, 400, 600, 700]
line-height: { body: 1.5 (24px on 16px), heading: 1.2 to 1.3 for small heads; 1.3 for 42px display }
radius-px: { small: 4, medium: 5, large: 12, pill: 999 }
spacing-px: [4, 6, 8, 12, 16, 24, 32, 48]
max-content-width-px: 1200
shadow: { card: "none (flat, separation by fill)", popover: "0 2px 10px rgba(0,0,0,0.5)" }
```

## Feel
Calm, institutional and approachable. Large amounts of white, a confident blue hero band carrying one big number or offer, and a single readable sans in navy and grey keep it feeling safe rather than flashy. Everything is flat: no gradients on UI, almost no shadow, structure comes from fills and spacing.

## Colour use
White dominates the page (roughly four fifths). Light grey and pale blue panels mark secondary regions. Royal blue is reserved for links and the main button, and appears as a full-bleed hero band on the home page with white text on it. Green is used rarely, for one high-intent account-opening button. Dark navy appears in headings on product pages and in a few dark sections. Text is near-black navy on white; muted grey for fine print. No dark mode observed.

## Type
One family throughout, Open Sans. Body is 16px at 24px line height, regular weight. Section headings are bold at 24 to 32px, while marketing headlines on product pages go large and light (42px, weight 300) in deep navy. A very large hero numeral (several times body size) carries the offer on the home page. Sentence case almost everywhere, no tracking changes, small 12 to 13px legal and caption text in grey. Link text is blue and unadorned until hover.

## Layout
Centred content column around 1200px. The home page opens with a slim utility bar (segment tabs, language, search), the logo row, a horizontal product menu, then a tall blue hero split into offer copy on the left and a white sign-in card on the right. Below it, a centred heading ("choose what is right for you" style) over a row of outline icons with blue labels. Product pages use alternating full-width bands, cards in rows of three or four, and generous vertical rhythm of 48 to 64px. On narrow screens columns stack and the sign-in moves into a compact form.

## Components
- Primary button: solid royal blue, white text, 5px radius, padding about 12px 16px, 16px text; used for Learn more, Browse cards, Sign in (sign-in is full width and semibold).
- Secondary button: pale blue tinted fill, blue semibold text, 4px radius, thin transparent border.
- Call-to-action button: solid green, white text, 4px radius, padding 6px 16px.
- Links: blue, regular weight, with small chevron arrows after helper links.
- Inputs: underline style (no box), 1px grey inset line at the bottom, floating label above, 14px text, a "Show" text toggle for passwords, small checkbox for remember me.
- Cards: white or pale grey, 12px radius, flat, no border or shadow; image cards have 10px top corners.
- Badges and chips: fully rounded (999px) small pills.
- Icons: thin single-colour outline icons in blue above short labels.
- Navigation: text-only menu, dark text, small grey utility links on top, thin dividers.
- Footer and legal: dense 11 to 13px grey text blocks, often with an FDIC-style trust strip at the very top of the page.

## Motion
Subtle. Buttons fade background colour over about 0.2s with a quick ease-out curve; panels and carets slide with 0.3 to 0.4s transforms. No parallax or large animation.

## Do / Don't
- Do keep pages mostly white and let one blue carry every action.
- Do use a single humanist sans, regular body, bold or light-large headings.
- Do put the key offer in one oversized number or phrase on a solid blue band.
- Do use modest radii (4 to 5px for controls, 12px for cards).
- Do keep fine print small and grey, but readable.
- Don't add drop shadows, gradients or decorative borders to ordinary cards.
- Don't use more than one accent besides blue; keep green for a single top-priority action.
- Don't set body copy in light weight or in colours paler than the muted grey.
