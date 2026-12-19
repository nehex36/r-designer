---
name: Square style notes
description: A confident, plain-spoken commerce site that pairs black-and-white minimalism with a single electric blue, big light-weight headlines and photography-led hero sections.
observed_from: https://squareup.com/us/en ; https://squareup.com/us/en/point-of-sale
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Square. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Square: style notes

## Tokens

```yaml
color:
  background: "#ffffff"        # main page background
  surface: "#f7f6f5"          # warm off-white bands and cards
  text: "#000000"             # body and headings (pure black)
  text-muted: "#707070"       # secondary copy, captions, footer links
  text-subtle: "#999999"      # tertiary / disabled text
  border: "#cccccc"           # input and divider lines
  border-soft: "rgba(128,128,128,0.35)"
  accent: "#006aff"           # main action colour (electric blue)
  accent-hover: "#0057d6"     # assumed slightly darker blue; hover is mostly a small lift, not a colour change
  success: "#0bb634"          # small green status accents
  inverse-bg: "#000000"       # dark hero/footer/promo bands
  inverse-text: "#ffffff"
  focus-ring: "#006aff"       # 2px outline on keyboard focus
font:
  heading: "Square Sans Display (proprietary variable sans) -> free substitute: Inter Tight or Inter (weight 400-500, tight tracking)"
  body: "Square Sans Text (proprietary variable sans) -> free substitute: Inter"
  secondary: "Cash Sans (proprietary, used on some section headings) -> free substitute: Inter"
  mono: "none observed -> system ui-monospace if ever needed"
type-scale-px: [12, 13, 14, 15, 16, 20, 32, 36, 48, 64]
weights: [400, 500]
line-height: { body: 1.5 (24px at 16px), heading: 1.15 (36px at 32px; 46px at 36px) }
letter-spacing: { h1: "-0.5px", h2-32px: "-0.64px (-2%)", small-heading: "+0.1 to +0.25px" }
radius-px: { small: 4, medium: 6, large: 24, pill: 9999 }   # 50px also common for pills
spacing-px: [5, 7, 10, 12, 18, 20, 30, 60, 80, 100]
max-content-width-px: 1280
shadow: { card: "0 4px 20px rgba(0,0,0,0.16)", popover: "0 8px 24px rgba(0,0,0,0.14)", focus: "0 0 0 2px #000" }
```

## Feel
Square feels like a clean storefront window: lots of white, pure black type, and one saturated blue used only for the things you should press. Headlines are large, light (regular weight, never bold) and tightly tracked, which gives a modern, friendly-but-serious voice. Real photography of shop owners fills the first screen, with the message laid over it and a small row of pill buttons beneath.

## Colour use
- White (#fff) and a warm off-white (#f7f6f5) alternate as section backgrounds; together they cover most of the page.
- Black is the text colour almost everywhere (about 660 of ~1100 text nodes measured) and also fills full-width dark bands, the mega-menu trigger area and the chat widget.
- Mid-grey #707070 handles secondary text; #999 and #bbb appear rarely for faint labels.
- Blue #006aff is the only brand colour: primary pill buttons, text links, focus outlines, a few highlights. It covers under 2% of the page.
- Green #0bb634 appears only in tiny status or checkmark details.
- Hero text sits in white over darkened photography.
- Light mode is the default; no dark theme observed.

## Type
- Headlines use a geometric grotesque in regular weight: 64px for the hero h1 with -0.5px tracking and tight leading; 48px and 36px for section titles; 32px with -2% tracking for card and feature titles.
- Body is 16px / 24px regular; supporting UI text is 14-15px; legal and meta text 12-13px.
- Weight 500 is reserved for small UI labels. Sentence case throughout, no all-caps labels, no underline-heavy styling.
- Copy blocks stay narrow (roughly 450-550px) next to wide imagery, keeping line length comfortable.

## Layout
- Content container up to 1280px, with narrower 944px blocks for text-led sections; wide imagery can bleed to the viewport edge.
- Sections breathe: typically 60-100px vertical padding; component gaps 10, 12, 20 and 30px; card grids use 60px row / 20px column gaps.
- First screen: a fixed transparent top bar (logo left, small white links centre, sign-in/cart right), a full-bleed photo, centred two-line headline and two pill buttons, then a logo strip of customer wordmarks near the bottom edge.
- Product pages alternate white and off-white bands with a large photo or device mockup beside a short headline, paragraph and button.
- On narrow screens the nav collapses to a menu icon and columns stack.

## Components
- Primary button: filled blue (#006aff), fully rounded pill (radius 9999), padding 10px 20px, about 42px tall, 15px regular label.
- Secondary button: white pill with dark text, same size, used beside the blue one over photos.
- Text links: black or blue, minimal underline; footer links grey.
- Navigation: 15px white labels over the hero (black once scrolled onto white), tight 18px x 10px hit areas, dropdown mega-menus with 20px category links on a white panel with a soft shadow.
- Cards: white or #f7f6f5 fill, 6px or 24px radius, no border, optional soft shadow (0 4px 20px at 16% black); image-led.
- Inputs and skip link: 2px solid blue outline, 5px radius; borders #ccc.
- Pills/chips: 50px radius for tags and tabs.
- Chat launcher: black pill bottom right with small avatar circles.
- Footer: black or off-white, multi-column grey link lists, 14px.

## Motion
Restrained. Buttons lift/scale slightly with a 0.15s ease-out transform; nav and list items fade opacity over 0.25s; text blocks fade and slide in over 0.3s as they enter the viewport; mega-menus use a short 0.1s linear colour change with a small delay.

## Do / Don't
- Do keep pages mostly white and off-white with black text; let photography supply the colour.
- Do use blue only for the main action and links, one blue button per view.
- Do set headlines in regular weight, large, with slightly negative tracking.
- Do make primary actions fully rounded pills about 42px tall.
- Do pair big imagery with short, narrow copy blocks and generous 60-100px section spacing.
- Don't use bold headlines, gradients, heavy borders or multiple accent colours.
- Don't use all-caps labels or small boxy buttons; keep radii either tiny (4-6px) or fully round.
- Don't add dark-mode or neon effects; keep shadows soft and rare.
