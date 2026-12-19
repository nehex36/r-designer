---
name: deepseek style notes
description: A calm, airy, near-white page with a single cornflower-blue accent, soft frosted pill buttons and a big light-weight geometric headline; the product sub-page flips to a near-black canvas with light text and small mono code.
observed_from: https://www.deepseek.com/en/ ; https://www.deepseek.com/en/harness/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by DeepSeek. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# DeepSeek: style notes

## Tokens

```yaml
color:
  background: "#F9F8F8"       # main marketing page (warm off-white)
  surface: "#FFFFFF"          # input panel / cards (often translucent white 30-45%)
  text: "#1E232C"             # body text, nav links (dark blue-grey)
  text-muted: "rgba(0,0,0,0.65)"   # footer links, small labels (also 0.7)
  border: "#E5E7EB"           # default hairline; buttons use rgba(9,45,78,0.18)
  accent: "#4176E6"           # cornflower blue: links, selected chip, logo
  accent-hover: "#3563C4"     # slightly deeper blue (estimated; hover not measured)
  accent-tint: "rgba(65,118,230,0.12)"  # selected chip fill, border at 0.3 alpha
  heading-ink: "#152443"      # h1 on the light page (deep navy)
  button-ink: "#121C31"       # ghost button text
  dark-background: "#0A0A0A"  # product sub-page canvas
  dark-surface: "#212123"     # dark cards; also #2C2C2E for raised areas
  dark-text: "#F9FAFB"        # primary text on dark; secondary #ADB2B8, #CFD3D6, #81858C
  dark-text-soft: "rgba(255,255,255,0.5)"  # paragraphs on dark
  signal-orange: "#DD8629"    # code/feature highlights on dark
  signal-purple: "#9474BC"
  signal-green: "#41C977"
font:
  heading: "Montserrat, sans-serif -> free substitute: Montserrat (Google Fonts)"
  body: "DM Sans, system-ui stack -> free substitute: DM Sans (Google Fonts)"
  mono: "Fragment Mono / ui-monospace, SFMono-Regular -> free substitute: Fragment Mono or JetBrains Mono"
type-scale-px: [10.5, 12, 13, 14, 15, 16, 18, 20, 36, 40, 50]
weights: [400, 500]
line-height: { body: 1.5-1.6, heading: 1.5 }
radius-px: { small: 6, medium: 12, large: 24, pill: 100 }
spacing-px: [4, 8, 10, 12, 20, 24, 48, 80]
max-content-width-px: 1080   # also 1280 outer, 880 for the prompt box, 640 for text
shadow: { card: "0 1px 3px rgba(0,0,0,0.08)", popover: "0 9px 28px rgba(41,70,122,0.2)" }
```

## Feel
Quiet and spacious: a pale canvas, very few colours, and one soft blue. Headlines are large but thin (regular weight, never bold), set in a wide geometric face that gives an optimistic, slightly futuristic tone. The marketing page is almost empty chrome, leaning on a hazy blurred gradient backdrop and a chat-style input as the hero. The Harness page is the opposite mood: dark, technical, with small mono code and coloured dots.

## Colour use
Light page: roughly 90% warm off-white and translucent white, text in #1E232C, blue #4176E6 reserved for the logo, links and the one active chip. Navy #152443 is used only on the h1. Dark sub-page: #0A0A0A canvas, white and grey text at several opacities, cards in #212123, and small orange, purple and green accents only to tag code or features. Borders are rarely visible; most boxes rely on translucent fills.

## Type
Headlines: Montserrat, weight 400, 50px on the home hero, 40px and 36px on the Harness page, with slight negative tracking (-0.02em) on the dark page. Card titles 20px DM Sans with -0.2px tracking. Body 16px (line-height 1.6), nav and controls 13-15px at weight 500. Footer text 14px at 65% black. Sentence case throughout, no all-caps labels. Mono snippets are tiny (about 10-12px) with roomy 2x line height.

## Layout
Centered single column, content around 1080px with a 880px prompt panel and 640px text blocks. Top bar: logo at left, a "Get App" ghost button and a small language toggle at right, 12px/24px padding, no background. Hero is vertically generous: big headline, then a wide frosted input card, then three pill links in a row. Footer has about 80px top padding with small muted link columns and legal text. Mobile collapses the nav into a menu button that opens a full-width list of 18px medium links with 24px vertical padding.

## Components
- Primary-looking actions are ghost pills: height 44px, padding 12px 20px, radius 100px, 1px border in translucent navy, fill white at 40%, text 15px medium.
- Nav button: 36px tall, radius 100px, 15px text, transparent border that becomes visible on hover (border-color 0.2s).
- Input panel: 24px radius, 2px light grey translucent border, white fill at about 32%, padding 4px 10px.
- Toggle chips inside the panel: 34px tall, 18px radius, 13px medium; selected chip uses blue text, blue 12% fill and blue 30% border; unselected has a 10% black border.
- Links: plain blue, no underline, 16px.
- Dark cards: #212123 fill, 12px radius, subtle white inset ring; code blocks in grey mono on near-black.
- Elevation is minimal: a faint 1px-blur shadow on light, a wide blue-tinted soft shadow for floating panels.

## Motion
Short colour/border transitions (about 0.2s). The home hero has a slowly shifting blurred gradient backdrop that fades in after load; otherwise movement is restrained.

## Do / Don't
- Do keep the page background off-white and let one blue (#4176E6) carry every interactive cue.
- Do use thin (400) large headlines in a geometric sans; avoid bold display text.
- Do use fully rounded pill buttons with translucent fills and hairline navy borders.
- Do give containers big radii (12-24px) and plenty of whitespace (24-80px steps).
- Don't add heavy shadows, gradients on buttons or multiple accent colours on the light theme.
- Don't use all-caps or wide-tracked labels.
- Do switch to the near-black palette only for technical or developer pages, and keep coloured accents tiny there.
