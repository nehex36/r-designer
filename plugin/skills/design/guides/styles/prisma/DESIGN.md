---
name: Prisma style notes
description: A clean, airy, near-white developer-product site with a soft warm-grey palette, geometric display headings, pill-shaped black buttons and faint pastel glows behind product mockups.
observed_from: https://www.prisma.io/ , https://www.prisma.io/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Prisma. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Prisma: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"       # main page background
  surface: "#F9FAF5"          # warm off-white panels, inset cards, button text on dark
  surface-subtle: "#F5F5F5"   # inline code chips
  text: "#3A3B3C"             # body text (the dominant text colour)
  text-heading: "#151515"     # headings, near-black
  text-muted: "#646567"       # paragraphs under headings, nav links, h3 labels
  border: "#E8E8E8"           # hairline dividers (also black at ~6% alpha for card outlines)
  border-strong: "#646567"    # outline of secondary buttons
  accent: "#151515"           # primary action: near-black pill with off-white text
  accent-hover: "#000000"     # primary button on hover/hero variant
  teal: "#00BBCB"             # highlight icons and small text accents
  teal-deep: "#009AAA"        # teal text on light backgrounds
  cyan-fill: "#01D7E4"        # small solid cyan highlights
  # secondary pastel accents (orange, pink, green) appear only as tiny check/tick icons and blurred glows
font:
  heading: "Sora (geometric sans) -> free substitute: Sora (Google Fonts)"
  body: "Inter (variable weight) -> free substitute: Inter (Google Fonts)"
  mono: "Geist Mono -> free substitute: Geist Mono (Google Fonts) or JetBrains Mono"
type-scale-px: [9, 10, 12, 14, 15, 16, 18, 20, 24, 28, 36, 46]
weights: [380, 500, 600]
line-height: { body: 1.5, paragraph-large: 1.625, heading: 1.06 }
radius-px: { small: 4, medium: 10, large: 18, pill: 999 }
spacing-px: [4, 6, 8, 12, 14, 16, 22, 24, 32, 48, 64, 96]
max-content-width-px: 1009
shadow: { card: "none (1px hairline outline instead)", popover: "0 -1px 10px rgba(172,171,171,0.3)" }
```

## Feel
Quiet and spacious: a white canvas, grey-scale text, very little colour, and large rounded containers. Personality comes from the rounded geometric headline font, fully round buttons, and soft rainbow glows that bleed out from behind a browser-window product mockup. It reads as modern, friendly and technical without being loud.

## Colour use
Roughly 95 percent of the page is white or warm off-white with charcoal text. Headings are near-black, paragraph text is mid grey, nav links are the same mid grey. The only saturated colours are cyan/teal for small icons and text highlights, plus tiny orange, pink and green ticks in feature lists and diffuse pastel glows around hero imagery. Borders are extremely faint (black at 6 percent opacity or light grey). No dark mode was observed on the pages visited.

## Type
Headings use Sora at weight 500, tight leading (about 1.06), sentence case, no letter-spacing tweaks; the home h1 is about 46px and section h2 about 36px, centred in the hero. Body copy is Inter at an unusual light-regular weight of 380, 16px with 24px leading; lead paragraphs are 18px mid grey with relaxed 1.6 leading and a narrow centred measure (around 60 to 70 characters). Small labels, nav items and button text are 14px at weight 500 to 600. Code and file names use a mono face in small grey chips (about 12px, 4px radius, light grey fill).

## Layout
Content sits in a single centred column about 1009px wide with 32px side padding; the nav and sections align to it. The first screen is a centred stack: small nav bar, large two-line headline, grey subhead, a row of three short tick-marked claims, two pill buttons, a small trust line, then the top of a large rounded product screenshot. Sections are separated by generous vertical space (around 96px) rather than rules. Cards are laid out in even grids with consistent gutters; on narrow screens they stack.

## Components
- Primary button: near-black (#151515) fill, off-white text, fully round pill, 14px/600 with 8px 16px padding in the nav; 16px with 12px 24px padding in the hero.
- Secondary button: transparent, 1px mid-grey outline, pill, 11px 22px padding, 16px text.
- Tertiary "Learn more" links: pill-shaped, no fill, 14px/600, 8px 14px padding.
- Nav: logo left, text links (Platform, Pricing, Resources and similar) in 14px/500 mid grey, search icon, text "Log in", and a black pill call to action at right; no visible bar border.
- Cards: white or off-white fill, 1px faint outline, radii of 10, 18 or 24px; no shadow, padding 14 to 32px. A small popover-like panel uses a 6px radius and a faint upward soft shadow.
- Product mockups: browser-window frames with three dots and a URL pill, heavily rounded, placed over pastel gradient glows.
- Code chips: inline, light grey, 4px radius.
- Footer: white, about 64px top padding, simple link columns and contact email.

## Motion
Subtle: colour and background transitions of about 0.15s on a standard ease curve for buttons and links, and 0.4s for some text colour changes. No heavy animation was noticed on static load.

## Do / Don't
- Do keep the page white with charcoal and grey text; let colour appear only in small accents and glows.
- Do make every button a full pill; use black for the single main action per view.
- Do use Sora for headings at weight 500 and Inter around weight 380 for body.
- Do separate sections with whitespace, not lines; keep content within roughly 1000px.
- Do give containers large radii (10 to 24px) and hairline outlines instead of shadows.
- Don't use bold or heavy headings, uppercase letter-spaced titles, or dark heavy backgrounds.
- Don't add saturated brand colour fills to large areas; teal stays small.
- Don't use sharp corners on buttons or cards.
