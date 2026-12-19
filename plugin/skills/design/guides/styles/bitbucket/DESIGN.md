---
name: Bitbucket style notes
description: A clean, white, corporate-friendly marketing look with a single saturated blue for actions, heavy rounded-grotesque headlines, pill buttons and playful flat colour blocks behind product screenshots.
observed_from: https://bitbucket.org/product, https://bitbucket.org/product/pricing (redirects to the Atlassian-hosted pricing page)
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Bitbucket. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Bitbucket: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # main page background
  surface: "#F8F8F8"           # alternating section bands, light panels
  surface-tint: "#E9F2FE"      # pale blue highlight panels, badges
  text: "#292A2E"              # body text (near-black, slightly warm-neutral)
  text-strong: "#101214"       # headlines
  text-muted: "#505258"        # secondary paragraphs
  text-subtle: "#696969"       # small eyebrow/labels (h4)
  border: "#DDDEE1"            # hairlines, dividers
  border-strong: "#B7B9BE"     # input and outline borders
  accent: "#1868DB"            # primary action colour (buttons, links)
  accent-hover: "#1558BC"      # darker blue on hover/press
  accent-classic: "#0052CC"    # older deeper blue, seen in links and icons
  navy: "#1C2B42"              # dark footers / dark feature bands, icon strokes
  navy-deep: "#091E42"         # rare deep ink for dark sections
  decor-green: "#5B7F24"       # olive green block in pricing hero art
  decor-teal: "#27455C"        # dark teal block in pricing hero art
  decor-yellow: "#F5A623"      # warm yellow/orange illustration block (hero art)
font:
  heading: "a custom geometric grotesque display face (heavy, slightly rounded) -> free substitute: Plus Jakarta Sans or Outfit (weights 700-800)"
  body: "a custom humanist sans text face -> free substitute: Inter or Source Sans 3; system stack -apple-system, Segoe UI, Roboto works too"
  mono: "none observed on marketing pages -> if needed: JetBrains Mono or ui-monospace"
type-scale-px: [12, 14, 16, 20, 24, 28, 48]
weights: [400, 500, 600, 700, 800]
line-height: { body: 1.3-1.5, heading: 1.17 (48/56) to 1.25 (24/30) }
radius-px: { small: 3, medium: 8, large: 20, pill: 9999 }
spacing-px: [4, 8, 10, 16, 22, 24, 32, 48, 64]
max-content-width-px: 1232
shadow: { card: "0 0 18px rgba(0,0,0,0.2) (rarely used)", popover: "0 8px 12px rgba(30,31,33,0.15), 0 0 1px rgba(30,31,33,0.31)" }
```

## Feel
Confident and uncluttered: lots of white, a very heavy black headline, and one strong blue that signals every action. The page is made friendly by pill-shaped buttons and by loose flat-colour rectangles (green, yellow, teal) tucked behind product screenshots, with small plus-sign sparkle marks as decoration. It reads as enterprise software made approachable rather than technical or dark.

## Colour use
White covers roughly 80 percent of the surface, with pale grey (#F8F8F8) bands to separate sections. Blue (#1868DB) is reserved for primary buttons, inline links and a few highlights; a lighter blue tint fills badges and callout panels. Text is two or three near-blacks, never pure black for body. Dark navy appears for footer or deep feature bands, and the saturated olive, teal and yellow tones appear only as illustration blocks, not as UI colours. Only a light theme was observed.

## Type
Headlines are set in a heavy display face (weight 800 at 48px with a 56px line height on the hero; weight 700 at 24px for section titles, with about 0.3px tracking on some). Sentence case throughout, left aligned, tight line length (hero headline wraps to about four short lines). Body copy is 14-16px in the text face at regular weight, muted grey for supporting paragraphs. Small eyebrow labels and h4s are 14px at weight 600 in mid grey. Button labels are 16px, weight 500.

## Layout
Content sits in a centred column up to roughly 1232px (with 30px side gutters) and narrower 960px blocks for text. The first screen is a two-column split: a large headline, one-line supporting text and a pill button pair on the left, with a product screenshot on a tilted collage of coloured squares on the right. A slim sticky top bar holds the logo, a few dropdown nav items, a search icon, a text sign-in link and a filled blue pill call to action. Sections stack with generous vertical padding (about 64-96px) and alternate white and light-grey. On narrow screens columns stack and the nav collapses.

## Components
- Primary button: blue #1868DB fill, white 16px text at weight 500, fully round (pill) corners, padding about 8-10px by 22-24px (larger hero variant uses 20px text). Hover darkens to #1558BC; transition about 0.2s.
- Secondary action: plain blue text link with a small diagonal arrow for external links (for example a "watch demo" style link), no fill.
- Navigation: white bar, dark text links with small chevrons on dropdowns, no border radius, a thin bottom line or soft shadow when scrolled.
- Cards and plan tiles: white or very light grey, thin #DDDEE1 border, small to medium radius (4-20px), minimal shadow.
- Badges and chips: pale blue (#E9F2FE) fill with blue text, small radius.
- Skip link: white box, 10px by 16px padding, appears only on focus.
- Cookie banner: dark-on-white panel anchored bottom, with outlined "reject" and filled amber "accept" buttons; not part of the core system.
- Footer: dark navy, multi-column link lists in light text.

## Motion
Subtle: 0.2s colour transitions on buttons and links, small dropdown fades in the nav. No heavy scroll animation observed.

## Do / Don't
- Do keep pages mostly white with grey section bands; let one blue carry all interactive elements.
- Do use very heavy (700-800) sentence-case headlines in near-black, and keep them short.
- Do make primary buttons fully pill-shaped, medium weight text, with a slightly darker blue on hover.
- Do place product screenshots on flat, off-centre colour blocks with a few small plus-mark accents.
- Don't use gradients, glows or dark mode on marketing pages; the feel is flat and bright.
- Don't use more than one accent for actions; green, teal and yellow are illustration colours only.
- Don't use sharp-cornered buttons or thick borders; keep borders to 1px light grey.
- Don't set body text in pure black or in tiny sizes below 14px except legal or labels.
