---
name: CircleCI style notes
description: A clean, light developer-tool site with a dark navy hero panel, big medium-weight Inter headlines, and a single electric-green pill call to action.
observed_from: https://circleci.com/, https://circleci.com/pricing/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by CircleCI. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# CircleCI: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # main page background (about 260 of the measured elements)
  surface: "#F7F9FC"          # cards, panels, alt sections
  surface-alt: "#F4F6F9"      # section bands behind white cards
  text: "#343434"             # body text
  text-strong: "#161616"      # headings on light backgrounds
  text-muted: "#4E5A6A"       # secondary copy
  text-on-dark: "#FAFAFA"     # copy on navy hero and footer
  border: "#D7DBE3"           # hairlines, dividers, input outlines
  accent: "#00DB75"           # main action colour (bright green)
  accent-hover: "#00B35F"     # deeper green for hover/pressed
  accent-bright-border: "#00F583"  # lighter ring on big green buttons
  accent-border: "#48A35A"    # ring on small green buttons
  accent-text: "#005700"      # dark green label on green buttons, green links
  accent-text-deep: "#003D00" # darkest green text
  accent-tint: "#85D69C"      # soft green fills/highlights
  navy-900: "#1C273A"         # footer background
  navy-700: "#2E3C52"         # secondary button on dark
  navy-500: "#4B6286"         # borders on dark controls
  info-blue: "#2152E5"        # small "New" badge text
font:
  heading: "Inter -> free substitute: Inter (Google Fonts)"
  body: "Inter -> free substitute: Inter (Google Fonts)"
  mono: "Space Mono -> free substitute: Space Mono (Google Fonts); occasional Space Grotesk for accents"
type-scale-px: [12.8, 14, 15, 16, 18, 20, 24, 32, 57, 71]
weights: [400, 500, 600]
line-height: { body: 1.5, heading: 1.2 }
radius-px: { small: 2, medium: 8, large: 16, pill: 9999 }
spacing-px: [2, 4, 6, 8, 12, 16, 24, 32, 48, 72, 96, 112, 160]
max-content-width-px: 1009
shadow: { card: "none (flat; separation by border or background tint)", popover: "soft diffuse shadow, low opacity" }
```

## Feel
Calm, confident and engineering-oriented. Mostly white and pale blue-grey pages are punctuated by one large rounded navy panel at the top, with oversized white headlines inside it and a single vivid green pill button as the only loud colour. Everything is flat: no heavy shadows, generous whitespace, soft 16px corners.

## Colour use
White dominates (roughly two thirds of backgrounds), with pale blue-grey (#F7F9FC / #F4F6F9) bands to separate sections. Text is a soft charcoal (#343434) on light areas, near-black (#161616) for headings. The hero and footer use deep navy; the footer is a slightly muted blue-navy. Green is reserved for primary actions, small success accents and link text (in its dark green shade for contrast). Blue appears only in tiny badges. No dark mode was observed on the public pages.

## Type
One family, Inter, carries everything. Headlines are large and sit at weight 500 on the hero (about 71px, line-height 1.2) and weight 400 for section titles (57px on pricing, 32px for card titles, 24px for sub-heads). Body is 16px/24px regular; nav links 15px; buttons 16 to 18px at weight 500. Letter-spacing is left at normal. Small badges are 12.8px semibold. Monospace (Space Mono) is used sparingly for technical or label accents. Headings are sentence case. Line length in text blocks tops out near 860px, usually narrower.

## Layout
Content sits in a centred column about 1009px wide with wide side margins; sections get 72 to 160px of vertical padding. The first screen is a slim announcement bar in pale grey-blue with a small badge and arrow link, then a big rounded navy hero card with headline on the left, two pill buttons beneath it, and a product mock on the right. Below are logo strips, three or four column card grids, and alternating tinted bands. Cards on pricing are 3 to 4 across with 48px/32px padding, collapsing to a single column on mobile.

## Components
- Primary button: green (#00DB75) fill, 1px lighter green border, dark green (#005700) text, weight 500, fully pill-shaped; 8px 24px padding at 18px size in hero, 8px 16px at 16px size in the nav.
- Secondary button on dark: navy (#2E3C52) fill, 1px #4B6286 border, white text, weight 400, pill.
- Nav: white bar, items 15px charcoal with 12px horizontal padding, a "Log in" text link and a green "Sign up" pill at right; search and language icons.
- Links: no underline, charcoal in body, dark green for emphasis, white on dark.
- Cards: white or pale tint, 16px radius, no shadow, border #D7DBE3 where needed; inner media often 8px radius.
- Badges: small rounded labels, blue semibold text, on pale background.
- Footer: deep navy-blue (#1C273A) with light text.
- Chat widget floats at bottom right with a dark pill-style quick-action buttons.

## Motion
Hover and colour transitions are 0.3s with a standard ease-out curve (cubic-bezier 0.4, 0, 0.2, 1) on colour and background. No dramatic animation noticed beyond product mock visuals.

## Do / Don't
- Do use a single bright green pill as the one primary action per view.
- Do keep surfaces flat: white, pale blue-grey, and one deep navy block.
- Do round big containers at 16px and controls into full pills.
- Do set headlines large and medium-weight, in Inter, sentence case.
- Do use dark green (#005700) text on green fills for contrast.
- Don't add drop shadows or gradients to cards.
- Don't use green for large background areas; keep it to actions and small accents.
- Don't mix more than one sans family; mono is for technical accents only.
