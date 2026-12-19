---
name: Todoist style notes
description: A warm, friendly productivity-app look - off-white pages with a faint peach cast, charcoal text, one confident tomato-red action colour, soft 8-15px rounding and tight bold geometric-grotesque headlines.
observed_from: https://www.todoist.com/ ; https://www.todoist.com/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Todoist. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Todoist: style notes

## Tokens

```yaml
color:
  background: "#fefdfc"        # main page background (near-white, faint warm tint)
  surface: "#ffffff"           # cards, panels, pricing tiles
  surface-alt: "#f9f7f6"       # quiet grey-beige fills, secondary buttons, inset areas
  text: "#25221e"              # body and headings (warm charcoal, not pure black)
  text-muted: "rgba(37,34,30,0.66)"   # paragraphs, sub-headlines (about #7f7c7a on white)
  text-faint: "rgba(37,34,30,0.49)"   # captions, fine print
  border: "rgba(37,34,30,0.18)"       # card and input outlines
  border-soft: "rgba(37,34,30,0.12)"  # inner dividers
  accent: "#e34432"            # primary action colour (tomato red)
  accent-hover: "#cf3520"      # slightly deeper red for hover/pressed (estimate from nearby red text tone)
  accent-text-on: "#ffffff"
  peach-wash: "#ffefe5"        # hero illustration panels, highlighted areas
  peach-soft: "#fff6f0"        # lighter wash variant
  peach-mid: "#ffb399"         # decorative gradients, accents in artwork
  link-blue: "#0f66ae"         # inline links, informational labels
  success-green: "#4c7a45"     # small positive badges ("save 20%" style chips, tinted green background)
  tint-hover: "rgba(37,34,30,0.07)"   # hover fill for ghost buttons and menu items
font:
  heading: "Graphik (proprietary grotesque) -> free substitute: Inter Tight or 'Plus Jakarta Sans' (weight 600)"
  body: "Inter (loaded as a custom font) -> free substitute: Inter, system-ui, sans-serif"
  mono: "none observed -> ui-monospace, 'JetBrains Mono' if needed"
  accent-script: "a handwritten face (Shantell Sans) appears in tiny annotations -> free: Shantell Sans (Google Fonts)"
type-scale-px: [12, 14.4, 15.4, 16, 17.8, 20, 21.5, 36, 52]
weights: [400, 500, 600, 700]
line-height: { body: 1.6 (paragraph lead 20px/32px), heading: 1.15 (52px/60px; 36px/46px; 21px/27px), ui: 1.35 (15px/21px) }
letter-spacing: { h1: "-1% (-0.52px at 52px)", h2: "-0.5% (-0.18px at 36px)", button: "+1% (0.15px)", body: "normal" }
radius-px: { small: 6, medium: 8, large: 10-15, pill: 9999 }
spacing-px: [2, 4, 8, 9, 14, 16, 24, 56]
max-content-width-px: 1009
shadow: { card: "0 1px 1px rgba(37,34,30,0.04), 0 1px 4px -1px rgba(37,34,30,0.07)", popover: "same hairline recipe, slightly stronger; also a 1px white ring (0 0 0 1px #fff)" }
```

## Feel
Calm, approachable and a little playful. Generous white space, a warm paper-like background, and a single saturated red that only appears on the things you are meant to press. Headlines are large, bold, centred and tightly set; everything else stays quiet and soft-edged, like a friendly tool rather than a corporate dashboard.

## Colour use
Roughly 90% of any page is the warm off-white background, white cards and charcoal text. Red (#e34432) is reserved for primary buttons, the logo mark, toggles in the "on" state and a few small icons. Peach washes (#ffefe5 to #fff6f0, sometimes fading to #ffb399) fill large rounded hero panels that frame product screenshots. Muted text is the charcoal at about two thirds opacity, so greys always look warm. Blue is used for text links and the occasional label, green only for small positive chips. Only a light theme was observed; no dark mode on the marketing pages.

## Type
Headlines: semi-bold (600), centred, with slightly negative tracking, about 52px for page titles, 36px for section titles and 21px for card titles. Body and UI text use a clean neutral sans at 16px, medium weight (500) for intro paragraphs at about 20px in muted charcoal. Buttons and nav links are 15px with a hint of positive letter-spacing. Paragraph lines are kept short (roughly 40-60 characters) in centred blocks. Sentence case everywhere; no all-caps labels.

## Layout
Content sits in a column roughly 1000px wide, centred, with a fixed top bar about 88px tall (logo left, text links in the middle, "Log in" ghost button and red "Start for free" button right). The first screen is a centred stack: big headline, one muted sentence, one red button, a tiny caption about availability, then a large peach rounded panel with a product mockup peeking in. Sections run 550-1200px tall with lots of vertical air and alternate text-over-screenshot and card-grid arrangements. The pricing page uses a short title, a pill review badge, a billing toggle, then side-by-side plan cards (stacking on narrow screens).

## Components
- Primary button: red fill, white 15px text at weight 600, radius 8px, padding 9px 14px (about 39px tall), no shadow. Larger hero version is the same shape, taller, with a subtle glossy red gradient feel.
- Secondary/ghost button: transparent or #f9f7f6 fill, charcoal text at weight 500, same 8px radius; hover adds a 7% charcoal tint.
- Nav: plain text links in charcoal with small chevrons on dropdown items; no underline, no borders.
- Cards: white fill, 1px border in 12-18% charcoal, radius 10-15px, padding about 24px; shadow is almost invisible (1px hairline plus a faint blur). Pricing cards have a large plan name, one line of muted description, a big price figure and a full-width button at the bottom.
- Toggle: pill switch, red when on, with a small green chip ("save") beside it.
- Badges/chips: small pill (9999px) with tinted background; review badge is a bordered pill with platform icons and stars.
- Inputs/selects: small bordered rounded boxes (about 8px radius) with the same soft border colour.
- Footer: quiet multi-column list of text links on the warm background.

## Motion
Transitions are short and smooth: about 150ms with a gentle ease-out curve (cubic-bezier 0.2, 0.8, 0.2, 1) on background-color and transform for buttons and links. Hero mockups animate in subtly (typed task text, small cursor illustration); nothing flashy.

## Do / Don't
- Do use one red for the main action per view and keep everything else neutral.
- Do tint every grey with the warm charcoal (#25221e at reduced opacity) instead of pure grey or black.
- Do centre large 600-weight headlines with slightly negative letter-spacing and keep paragraphs short and muted.
- Do round everything gently: 8px for controls, 10-15px for cards, pills for chips.
- Do frame product screenshots in big peach-washed rounded panels.
- Don't add heavy shadows, gradients on buttons or bright secondary colours; blue and green stay tiny.
- Don't use all-caps labels, thin light-weight headings or sharp corners.
- Don't mix more than one decorative handwritten touch per section.
