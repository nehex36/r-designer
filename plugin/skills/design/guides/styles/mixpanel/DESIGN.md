---
name: Mixpanel style notes
description: A calm, airy analytics-product look with near-black ink on off-white, soft lavender-to-violet gradient glows, tight geometric grotesque headlines and fully rounded pill buttons.
observed_from: https://mixpanel.com (redirects to /home/), https://mixpanel.com/pricing/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Mixpanel. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Mixpanel: style notes

## Tokens

```yaml
color:
  background: "#FAFAFA"        # home page body (pricing page uses #FFFFFF)
  surface: "#FFFFFF"           # cards, panels, pricing tiles
  text: "#1F2023"              # headings and primary ink (soft near-black)
  text-muted: "#666666"        # secondary copy; also rgba(0,0,0,0.6-0.7) overlays
  border: "#E4E4E7"           # hairlines (approximate; borders are rare, mostly tints are used instead)
  accent: "#7856FF"            # violet used for highlights, primary callouts and chat CTA
  accent-hover: "#6544E6"      # slightly darker violet (inferred)
  ink-button: "#1F2023"        # primary pill button fill, white label
  ghost-button: "rgba(0,0,0,0.07)"  # secondary pill button fill
  deep-purple: "#150040"       # dark feature sections and footer-like bands
  plum: "#1B0B3B"              # alternate dark purple band
  lavender: "#DAD0FF"          # light tint for badges, glow washes
  lavender-wash: "#E8DDFF"     # gradient start, fades to transparent
  mauve-grey: "#958BA6"        # muted purple-grey fills
  peach-on-dark: "#FFBFB1"     # warm headline colour on dark sections
  mint-on-dark: "#C4F1ED"      # cool secondary text colour on dark sections
  grey-on-dark: "#8F8F91"      # captions on dark
font:
  heading: "Garnett (medium weight, proprietary grotesque) -> free substitute: Space Grotesk or Manrope"
  body: "Garnett Regular / Inter -> free substitute: Inter"
  accent-font: "Apercu Pro (secondary UI labels) -> free substitute: DM Sans"
  mono: "none observed in marketing pages -> use ui-monospace, JetBrains Mono"
type-scale-px: [10, 12, 14, 16, 22, 28, 36, 42, 48]
weights: [400, 500]   # headings reach emphasis through the medium-cut font file, not bold weights
line-height: { body: 1.68 (small text), heading: 1.2 }
radius-px: { small: 4, medium: 8, large: 24, pill: 100 }
spacing-px: [4, 8, 10, 14, 16, 24, 40, 56]
max-content-width-px: 1440   # inner wrappers also seen at 1500, 900, 680
shadow: { card: "inset -2px -2px 4px rgba(0,0,0,0.05), inset 2px 2px 2px #fff", popover: "0 30px 60px rgba(21,0,64,0.2), inset 0 3px 4px rgba(255,255,255,0.15)" }
```

## Feel
Light, spacious and slightly dreamy: big pale canvas, headlines set in a tight geometric sans, and soft vertical violet and lilac gradient glows that bleed in behind product screenshots. Controls are small, rounded pills, and dark deep-purple bands give contrast breaks. It reads as friendly product analytics rather than a dense enterprise dashboard.

## Colour use
Roughly 80 percent of the surface is off-white or white with near-black ink (#1F2023) and 60-70 percent black for secondary text. Violet (#7856FF) and pale lavender tints appear as glows, badges and highlights, never as large flat fills on light pages. Dark sections use deep purple (#150040 / #1B0B3B) with white text at 70 to 100 percent opacity, and headings there may switch to peach or mint for warmth. There is no dark-mode toggle; dark appears only as section bands.

## Type
Headlines (h1, h2) are 48px, regular weight on a medium-cut face, line-height about 1.2 and letter-spacing slightly negative (about -0.02em). Subsection headings are 28px with -0.28px tracking, and card titles are 22px. Body and UI text runs at 12 to 16px, with small labels slightly open-tracked (+0.02em). Sentence case throughout; headlines are short, conversational and left-aligned, kept to roughly 700px lines.

## Layout
Content sits in wrappers up to about 1440px, with 24px side gutters on narrow screens. Vertical rhythm is generous, with 40 to 56px gaps between blocks and sections. The first screen is a large left-aligned headline over a pale gradient, a big product-UI mockup with a tab strip underneath (analytics, session replay, experiments, and so on), and a floating chat widget in the corner. Pricing is a row of equal tiles. On narrow viewports the nav collapses to a hamburger with Log In, Contact Sales and Get Started kept visible.

## Components
- Primary button: pill (radius 100px), fill #1F2023, white 12px label, padding about 8px 8px 8px 14px with a trailing arrow chevron.
- Secondary button: pill with translucent fill rgba(0,0,0,0.07) and dark text.
- Text links: inherit ink colour, usually small and unadorned; arrow glyphs signal forward movement.
- Nav: transparent bar over the page background, wordmark at left, small 12px links, language globe icon, then a button cluster at right.
- Cards: white, radius 8 to 24px, little or no border, soft inset highlight shadow giving a gentle embossed feel; pricing tiles use 24px corners.
- Badges: lavender (#DAD0FF) small pills with tiny type.
- Chat widget: white floating card, 8px to 12px radius, violet filled CTA.
- Footer/dark bands: deep purple with white and muted white text.

## Motion
Transitions are default "all" easing on interactive elements, with gradient glows and product mockup tabs animating gently on scroll. Nothing is bouncy; changes are fades and small slides.

## Do / Don't
- Do keep pages mostly off-white with near-black text and use violet only as a glow or highlight.
- Do use fully rounded pill buttons, dark primary and translucent grey secondary, with a small arrow.
- Do set headlines at 48px with tight tracking and regular weight, not heavy bold.
- Do use deep purple bands for contrast sections, with peach or mint heading accents.
- Do leave large vertical whitespace (40 to 56px gaps).
- Don't add hard borders or heavy drop shadows; use tints and soft inset highlights instead.
- Don't use saturated violet as a full-page background on light pages.
- Don't mix in sharp 0px corners on controls; keep radii at 8px or above for cards and 100px for buttons.
