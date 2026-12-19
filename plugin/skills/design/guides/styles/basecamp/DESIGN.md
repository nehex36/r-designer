---
name: Basecamp style notes
description: A warm, friendly, confident marketing look: cream page background, heavy tightly-tracked grotesque headlines in slate ink, one saturated electric blue for actions, and big soft-shadowed product screenshots as the main imagery.
observed_from: https://basecamp.com/, https://basecamp.com/pricing
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Basecamp. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Basecamp: style notes

## Tokens

```yaml
color:
  background: "#fff9f5"   # warm cream, used on the hero band and some sections
  background-plain: "#ffffff"   # most content sections and pricing
  surface: "#ffffff"      # cards, screenshot frames, panels
  text: "#29353c"         # dark slate ink, used for nearly all text (never pure black)
  text-muted: "#29353c at 70-85% opacity"
  border: "rgba(0,0,0,0.06)"   # hairline rings built from box-shadow, rarely real borders
  accent: "#117af3"       # primary action blue (sign-up buttons, highlights)
  accent-hover: "#0a76ed" # slightly deeper blue
  accent-link: "#146dc7"  # inline text links, a little darker for contrast
  accent-tint: "rgba(17,122,243,0.10)"   # pale blue chips, highlights, focus washes
  highlight: "#ffdc74 at 50% opacity"    # marker-yellow emphasis behind words
  success: "#008a10"      # green buttons / confirmations (pricing page)
  danger: "#e42828"       # red, rare
  dark-section: "#27333b" # near-slate dark bands (pricing / footer area)
  secondary-button: "#29353c fill with #fff9f5 text"   # "Sign in" style pill
font:
  heading: "Graphik (proprietary) -> free substitute: Inter Tight or Figtree, weight 800"
  body: "Graphik -> free substitute: Inter or Figtree"
  mono: "Monaspace -> free substitute: JetBrains Mono or ui-monospace"
type-scale-px: [11, 12.4, 13.8, 16.5, 19.3, 22, 30, 36]   # observed at a 1024px-wide viewport; sizes scale fluidly with width
weights: [400, 500, 600, 800]
line-height: { body: 1.5, heading: 1.15 }
radius-px: { small: 5.5, medium: 14, large: 30, pill: 999 }
spacing-px: [7, 10, 12, 14, 22, 33, 55, 88]
max-content-width-px: 970
shadow: { card: "0 0 0 1px rgba(0,0,0,.06), 0 3px 22px -7px rgba(0,0,0,.04)", popover: "0 1px 3px rgba(0,0,0,.12), 0 5px 15px rgba(0,0,0,.30)" }
```

## Feel
Approachable and a little cheeky rather than corporate. Big, fat, tightly spaced headlines sit on a warm cream wall, with a single bright blue for every call to action and a collage of large, softly lifted product screenshots (with hand-drawn style annotations) doing the visual work. It reads like a confident small company talking plainly, not a SaaS template.

## Colour use
Roughly 90 percent of the page is cream or white with slate text. Blue appears only on primary buttons, a few links and pale tinted badges. Yellow is a marker-style highlight used sparingly on key words. Dark slate is reserved for a few inverted bands and the small "Sign in" pill. Green and red are functional only. There is no dark mode observed.

## Type
One grotesque family throughout. Headlines are extra bold (800) with clearly negative letter-spacing (about -2.5 percent of size), line-height near 1.15, and are often centred in the hero. Body copy is regular weight at a generous size with slight negative tracking and a relaxed 1.5 line-height. Small utility text (nav, buttons, labels) is 11 to 14px at weight 500 to 600, sentence case, no uppercase labels. Hero lines are kept to a short measure and broken deliberately into two balanced lines.

## Layout
Centred single column with a content width around 970px, generous vertical rhythm (large 55 to 90px gaps between sections). First screen: tiny top bar with a sign-in pill on the left, a centred logo mark, and a blue sign-up button on the right; below, a row of small blue text links, a bold two-line headline, one line of subcopy, then a staggered collage of screenshots running off the edges. On narrow screens the collage stacks and the bar collapses to the same two buttons.

## Components
- Primary button: solid #117af3, white text, weight 500 to 600, compact padding (about 10px by 11px at small size), small corners (about 5px); transitions colour and opacity in 0.15s.
- Secondary button: slate fill with cream text, fully rounded pill.
- Links: blue (#146dc7), weight 600, no heavy underline; a row of such links acts as the sub-navigation under the hero.
- Cards and screenshot frames: white, large radius (up to 30px), hairline ring plus a very soft wide shadow, so they look lifted but quiet.
- Badges and chips: pale blue tint (10 percent) with blue text, pill or small radius.
- Pricing: white page, one featured plan with a green or blue action button, dark slate band below.
- Cookie banner: small dark box with a ghost "No, thanks" button (translucent white fill, square corners).
- Imagery: real product screenshots, photographic wallpaper backgrounds inside them, hand-lettered scribble captions with arrows.

## Motion
Minimal. Only 0.15s colour/opacity fades on buttons and links. No parallax or scroll choreography was noticeable.

## Do / Don't
- Do set headlines at weight 800 with tight negative tracking and short balanced lines.
- Do use the warm cream (#fff9f5) for the hero and keep slate (#29353c) instead of black for text.
- Do reserve the electric blue for actions and links; use one primary button per view.
- Do show the product with large screenshots in rounded white frames with soft layered shadows.
- Do use yellow only as a thin marker-style highlight behind a word or two.
- Don't use uppercase eyebrow labels, gradients, or heavy borders; build edges from hairline shadow rings.
- Don't add extra accent hues beyond blue, with green and red kept functional.
- Don't cram content: keep a narrow column and big gaps between sections.
