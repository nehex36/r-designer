---
name: Ghost style notes
description: A confident, editorial-modern publishing-platform look, with a huge tightly-set bold sans headline on white, near-black buttons and dark product screenshots, and occasional loud accents of hot pink, lime and amber.
observed_from: https://ghost.org/ ; https://ghost.org/pricing/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Ghost. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Ghost: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # main page background
  surface: "#FFFFFF"           # cards and panels on light sections
  surface-dark: "#15171A"      # dark sections, primary button fill, product mockup chrome
  surface-dark-alt: "#18181B"  # zinc-black used for dark cards / pills
  text: "#000000"              # body and most headings
  text-heading-tint: "#112220" # very dark green-black, used on the home hero headline
  text-muted: "#4B5563"        # secondary copy on light (pricing lists)
  text-subtle: "#9CA3AF"       # tertiary / captions (also slate #94A3B8 on dark areas)
  text-on-dark: "#FFFFFF"
  border: "#E5E5E5"            # 1px card and divider lines
  accent: "#FF247D"            # hot pink, dominant coloured text on pricing page (ticks, prices, highlights)
  accent-hover: "#E01E6D"      # slightly deeper pink (estimated for hover)
  highlight-lime: "#D1FF19"    # tiny eyebrow labels over dark sections
  highlight-amber: "#FEC137"   # announcement pill on the home page
  deep-green: "#1A2E05"        # dark olive-green panel behind some feature blocks
  success-tint: "#DCFCE7"      # pale green badge background
font:
  heading: "Inter (variable) -> free substitute: Inter from Google Fonts"
  body: "Inter (variable) -> free substitute: Inter from Google Fonts, fallback system-ui sans-serif"
  mono: "none observed in marketing pages -> ui-monospace, 'JetBrains Mono' if needed"
type-scale-px: [12, 14, 15, 18, 20, 24, 36, 48, 96]
weights: [400, 500, 600, 700]
line-height: { body: 1.5, heading: 1.0 to 1.15 }
radius-px: { small: 6, medium: 8, large: 16, pill: 9999 }
spacing-px: [2, 6, 8, 12, 16, 24, 32, 40]
max-content-width-px: 1400   # wide containers; text blocks narrower at 576 to 768; some sections 1152 to 1280
shadow: { card: "none (flat; borders do the work)", popover: "soft low-opacity drop shadow, minimal" }
```

## Feel
Loud and editorial on first screen, calm and plain everywhere else. A giant bold sans-serif headline with very tight tracking sits centred on a white page, followed by a large dark product dashboard screenshot. The overall voice is that of a creator tool: confident, minimal chrome, flat surfaces, with a few saturated colour hits (pink, lime, amber) used sparingly as accents rather than as backgrounds.

## Colour use
- Light mode dominates: white page, black text, almost no tinted backgrounds. Roughly 95% of the viewport is white or black.
- Near-black (#15171A) is the action colour: primary buttons and dark feature sections. Dark mockups of the product dashboard also use this tone, with purple/magenta chart gradients inside.
- Pink (#FF247D) is the signature accent on the pricing page: prices, check marks, emphasised words and key buttons. It appears on hundreds of text nodes but at small sizes, so it reads as a thread rather than a flood.
- Lime (#D1FF19) is reserved for tiny uppercase eyebrow labels on dark blocks; amber (#FEC137) fills a single rounded announcement pill above the hero.
- Greys (cool gray scale: #4B5563, #9CA3AF, #94A3B8, #CBD5E1) carry secondary text. Borders are a neutral light grey, 1px.

## Type
One family throughout, a neo-grotesque variable sans. The hero headline is enormous (96px on home, 48px on inner pages), bold 700, line-height equal to or barely above the font size, letter-spacing about -2.5% (-2.4px at 96px, -1.2px at 48px). Section titles are 36px bold with about -2.5% tracking. Eyebrow labels are 12px, bold, uppercase-style with wide tracking (about +0.1em). Body copy is 15px regular at 1.5 line-height; lead paragraphs are 18px. Small UI text is 14px, with feature-card titles at 14px semibold and slight positive tracking. Line length in prose stays narrow (roughly 576 to 672px). Headings are centred in hero and section intros; lists and cards are left-aligned.

## Layout
Wide centred container (up to about 1400px) with generous vertical rhythm between sections (large blank bands, roughly 80 to 128px). Home first screen: slim top nav, small amber pill, centred two-line giant headline, then a wide dark dashboard screenshot partially cropped by the fold. Pricing is a multi-column tier grid with row-based feature lists (rows of about 12px vertical padding, 32px column gaps). Content collapses to a single column on mobile with the nav folded into a menu button; headline scales down proportionally.

## Components
- Primary button: fill #15171A, white 14px text, weight about 400 to 500, padding 8px 16px, radius 6px, transparent 1px border. Placed at far right of nav ("get started" style call to action).
- Secondary / nav links: plain black text 15px, no underline, with small chevrons for dropdowns (Product, Resources). "Sign in" is a plain text link.
- Announcement pill: amber fill, black text, fully rounded (pill) radius.
- Cards: white or dark (#18181B) surfaces, 1px #E5E5E5 border where light, radius 8px (small cards) or 24px (large feature tiles), no shadow.
- Pricing tiers: bordered cards, radius 8px, pink prices, tick-style feature rows divided by thin lines.
- Badges: small pale tinted chips (e.g. pale green) with rounded corners.
- Product screenshots: dark UI window with 16px top radius, shown full-bleed-ish below the hero.
- Footer: link columns on dark or white, 14 to 15px muted links.

## Motion
Restrained. Interactive elements use short transitions (about 0.15s, all properties) for hover colour/opacity; a few larger elements use 0.3s. No heavy parallax observed; any motion is confined to subtle hover and reveal effects.

## Do / Don't
- Do set big headlines in bold Inter with negative tracking and line-height near 1.0.
- Do keep surfaces flat: white, 1px light-grey borders, no drop shadows on cards.
- Do use near-black #15171A for primary buttons and dark sections.
- Do spend the saturated colours (pink, lime, amber) in small doses: prices, ticks, eyebrow labels, one pill.
- Do use 6px radius for buttons, 8px for small cards, 24px for large tiles.
- Don't introduce gradients or glossy effects outside of product screenshots.
- Don't use more than one accent colour in the same small component.
- Don't use serif or decorative fonts; keep a single sans family.
