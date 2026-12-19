---
name: Replit style notes
description: A warm, airy, near-white marketing site with a single vivid orange-red accent, oversized tightly tracked light-weight headlines, and soft rounded pill and card shapes.
observed_from: https://replit.com, https://replit.com/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Replit. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Replit: style notes

## Tokens

```yaml
color:
  background: "#FAFAFA"        # main page background (home hero fades toward a warm cream, about #FAF6F1)
  background-warm: "#FAF6F1"   # header / hero wash
  surface: "#FFFFFF"           # cards, input panels
  surface-alt: "#F2F2F2"       # chips, tags, quiet buttons (also #F5F5F5, #F6F5F4)
  text: "#1B1B1B"             # strongest text
  text-heading: "#3A3A3A"      # h1/h2 and links, slightly softer than body black
  text-muted: "#797979"        # most frequent text colour, secondary copy
  text-faint: "#949494"        # sub-headline / placeholder-like copy
  border: "#EBEBEB"            # card outlines on light pages
  border-strong: "#D4D1CE"     # warm grey dividers
  accent: "#FF3C00"            # primary action, orange-red
  accent-hover: "#E63600"      # slightly darker (assumed; not measured)
  accent-tint: "#F9F1EE"       # selected plan card fill, with 1px accent border
  on-accent: "#FFFFFF"
font:
  heading: "Replit Diatype (proprietary geometric grotesque) -> free substitute: Inter Tight or Instrument Sans"
  body: "Replit Diatype -> free substitute: Inter or Instrument Sans"
  mono: "Replit Diatype Mono -> free substitute: JetBrains Mono or IBM Plex Mono"
type-scale-px: [12, 13, 14, 16, 20, 28, 32, 36, 64, 69]
weights: [400, 460, 500, 600]
line-height: { body: 1.4-1.6 (UI text mostly default), heading: 1.0 (headline line-height equals font size) }
radius-px: { small: 6, medium: 8, large: 16, pill: 9999 }
spacing-px: [2, 4, 8, 12, 16, 20, 24]
max-content-width-px: 1280   # wider containers up to about 1390 also appear
shadow: { card: "none (1px border instead)", popover: "0 8px 24px rgba(0,0,0,0.12)" }
```

## Feel
Calm and spacious rather than techy. The page is almost white with a faint warm glow behind a single huge question headline, and one hot orange-red is the only saturated colour. Headlines are thin-looking (regular weight, big, tightly squeezed letters) while the interface chrome is small, 14px, and soft. It feels like a friendly consumer product that happens to be a developer tool.

## Colour use
- Roughly 95 percent of the surface is neutral: #FAFAFA page, white cards, light grey chips.
- Text is a stack of greys: near-black for emphasis, mid-dark grey for headings and links, mid grey (#797979) for the bulk of secondary text. Warm-tinted greys are used on dividers.
- Orange-red #FF3C00 is reserved for the primary call to action (Sign up, the round send arrow in the prompt box) and to outline or tint the recommended pricing plan. It never fills large areas.
- Light mode is the observed default; no dark mode was seen on these pages.

## Type
- One sans family used almost everywhere, one matching mono for rare code-like labels.
- Hero and page titles: 64px, regular weight, line-height equal to size, strong negative tracking (about -6 percent of the size). Large section titles reach about 69px with similar tracking.
- Mid headings: 36px with about -3 percent tracking, regular weight. Pricing section heads are 32px at weight 460.
- Body and UI: 14px, regular; labels at 12-13px; emphasis via weight 460-500 rather than size. Sub-headline under the hero is large and pale grey.
- Sentence case throughout; no all-caps labels were seen.

## Layout
- Content centred in a container of about 1280px; generous vertical space between sections.
- First screen: slim top bar (logo left, five text links with chevrons, then Contact, Log in, and the orange Sign up at the right), then a centred headline, one line of subcopy, a wide rounded prompt box with a round orange arrow button, a row of rounded icon tiles for starting points (website, mobile, design, slides, animation), and faint example-prompt chips below.
- Pricing: a row of outlined cards with 20px padding and 16px radius; the recommended one has an accent border and warm tint.
- Gaps are small and regular: 8, 12, 16, 24px.

## Components
- Primary button: orange fill, white 14px text at weight 500, padding 8px 12px, radius 8px, hairline transparent border. A round or pill variant (radius 100px) is used for the prompt submit.
- Secondary/ghost: light grey (#F6F6F6) or page-coloured fill, dark text, radius 6px, no border.
- Chips and tags: #F2F2F2 fill, 0 8px padding, radius 6px, 12-13px text.
- Icon tiles: white or very light squares with 12-16px radius and a thin border.
- Cards: 1px #EBEBEB border, 16px radius, 20px padding, flat (no shadow); fills of white, #FAFAFA, or a pale cool grey.
- Prompt box: large light panel, 16-24px radius, soft diffuse orange-tinted glow around it on the home page.
- Navigation: sticky light bar in the warm cream tone, 14px text, chevrons on dropdown items.
- Popovers/menus: white, 8px 24px blur soft shadow at 12 percent black.

## Motion
Transitions are gentle: transform, translate and scale changes around 0.4s ease-out on the header; most elements use a generic all-property transition. Nothing flashy was noticed beyond a soft hero glow and scrolling reveal.

## Do / Don't
- Do keep the page near-white and let orange-red appear only on the main action and the highlighted choice.
- Do set big headlines in regular weight with heavy negative letter-spacing and line-height 1.
- Do round everything: 6-8px for controls, 16px for cards, full pill for submit buttons.
- Do separate cards with 1px light borders instead of shadows; reserve shadow for floating menus.
- Do keep UI text at 14px and use weight 460-500 for emphasis.
- Don't use bold heavy headlines, all-caps labels, or multiple saturated accent colours.
- Don't fill large sections with the accent; use tints (#F9F1EE) instead.
- Don't use hard black borders; stay with warm or neutral light greys.
