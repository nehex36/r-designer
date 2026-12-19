---
name: LangChain style notes
description: A near-black, deep-navy dark theme with pale ice-blue text, very light thin display headings, a single saturated blue accent for banners, and sharp-cornered, technical-feeling layouts with soft blue glows.
observed_from: https://www.langchain.com, https://www.langchain.com/langsmith
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by LangChain. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# LangChain: style notes

## Tokens

```yaml
color:
  background: "#030710"        # main page background, near-black navy
  surface: "#0B1018"           # darker panels
  surface-2: "#161F34"         # raised navy panels
  surface-3: "#0D1322"         # section/card fill on product pages
  text: "#CCE9FF"              # body text, pale ice blue
  text-muted: "#8B96A8"        # secondary/grey-blue text
  text-strong: "#F2FAFF"       # hero headline
  text-on-white: "#FFFFFF"     # text on the accent banner, some card titles
  heading-accent: "#7FC8FF"    # sub-headlines and section titles, sky blue
  border: "#2F4B68"            # outlined buttons and dividers
  border-soft: "#E8EDF5"       # hairlines on light sections
  accent: "#006DDD"            # announcement bar and strong blue blocks
  accent-hover: "#0A7FF0"      # (inferred) slightly brighter blue
  button-primary-bg: "#E5F4FF" # pale ice fill for primary buttons
  button-primary-text: "#030710"
  light-section-bg: "#F2FAFF"  # occasional pale sections
  light-section-tint: "#E5F4FF"
  glow: "rgba(90,150,240,0.28)" # blue glow under feature cards
font:
  heading: "Twklausanne (geometric-grotesque, ultra-light weights) -> free substitute: Inter Tight or Instrument Sans at weight 200-300"
  body: "Aeonik (clean grotesque) -> free substitute: Inter or DM Sans"
  mono: "none observed; buttons and labels use the body face"
type-scale-px: [11, 12, 12.5, 14, 16, 24, 30.7, 32, 48, 56, 64, 72]
weights: [200, 250, 300, 400]
line-height: { body: 1.5, heading: 1.1 }
radius-px: { small: 6, medium: 16, large: 28, pill: 999 }
spacing-px: [8, 12, 16, 24, 32, 48, 64, 96]
max-content-width-px: 1416
shadow: { card: "rgba(90,150,240,0.28) 0 34px 90px -34px", popover: "rgba(70,125,235,0.1) 0 0 90px 0 inset" }
```

## Feel
Dark, calm and engineered. A black-navy field carries enormous, feather-light headlines in ice blue, with a faint particle or dotted graphic behind the hero. Corners are mostly square, with small rounded buttons, so it reads as precise tooling rather than friendly consumer software. Blue is the only hue, used in many tints.

## Colour use
Roughly 85 percent of a page is the near-black navy background with pale blue body text. Sky blue (#7FC8FF) is reserved for sub-headlines, lead paragraphs and section titles. The saturated blue (#006DDD) appears sparingly, mainly as a full-width announcement strip at the very top. Some sections flip to a pale ice background (#F2FAFF / #E5F4FF) with near-black text, giving a light/dark rhythm down the page. Muted grey-blue (#8B96A8) handles captions and footer links. Logos of customers sit in a monochrome white row.

## Type
Headlines are huge and extremely light: about 72px at weight 200 on the hero, 56-64px at 300 for section titles, with tight negative tracking (about -3 percent) and line height around 1.1. Lead paragraphs under headlines are 32px at weight 250 in sky blue, equally tight. Section subtitles run about 31px at 300. Body copy is 16px/24px in a different, more neutral grotesque; buttons and nav are 14px regular, sentence case, no letter spacing. Small eyebrow labels are 11-14px. Lines stay short; text blocks are capped near 416-445px.

## Layout
Content sits in a container up to roughly 1416px wide with generous side margins. The first screen: a thin blue announcement bar, a transparent top nav (logo left, dropdown menus and a pair of buttons right), then a huge headline, a one-line sky-blue subtitle, two buttons and a strip of customer logos. Sections are stacked full-width with large vertical gaps (96px and above), alternating dark and pale backgrounds. Feature cards sit in multi-column grids that collapse to a single column on narrow screens.

## Components
- Primary button: pale ice fill (#E5F4FF), near-black text, 14px, padding 12px 24px (compact variant 8px), radius 6px, no border.
- Secondary button: transparent, 1px border #2F4B68, ice-blue text, same size and radius.
- Nav: text links 14-16px in pale blue, dropdown chevrons, a primary button as the last item.
- Announcement bar: full-width #006DDD, white text, 8px 24px padding, square corners, a small "learn more" link at the right.
- Cards: dark navy fill (#0D1322 to #161F34), radius 16px (some 28px), faint borders, and a large soft blue drop glow beneath them instead of a hard shadow.
- Tags and chips: fully rounded (999px) small pills.
- Chat widget: floating translucent grey bubble bottom right with a round avatar button.
- Footer: dark, muted grey-blue links in columns.

## Motion
Links and buttons use a 0.3s transition for colour and background. The hero has a subtle animated dotted or particle graphic. No bouncy effects.

## Do / Don't
- Do use a near-black navy background with ice-blue text, never pure black or pure white text on the dark sections.
- Do set big headlines at weight 200-300 with tight negative letter spacing.
- Do keep sub-headlines in sky blue (#7FC8FF) and keep the saturated blue for one banner or block per page.
- Do keep corners nearly square: 6px on buttons, 16px on cards, pills only for tags.
- Do use soft blue glow shadows under cards rather than grey drop shadows.
- Don't introduce a second hue such as orange or green; vary only the blue tint.
- Don't use bold headlines; heavy weights break the airy look.
- Don't crowd sections; keep large vertical spacing and narrow text columns.
