---
name: Deloitte style notes
description: A restrained corporate look built on a black header and hero, large light-weight white headlines, generous white space, and a single calm blue for actions, with small touches of fresh green.
observed_from: https://www.deloitte.com/global/en.html, https://www.deloitte.com/global/en/services.html (redirect target of /services/consulting.html)
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Deloitte. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Deloitte: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # main page background for content sections
  background-dark: "#000000"   # global header bar and hero / feature bands
  surface: "#F5F5F5"          # alternate content bands, panels (also seen #F5F6F6)
  surface-tint: "#DDEFE8"     # pale mint band for highlighted content
  text: "#000000"             # body and headings on light
  text-on-dark: "#FFFFFF"     # headings on black
  text-soft-on-dark: "#D0D0CE" # default inherited text colour in header/footer/hero
  text-muted: "#53565A"       # secondary copy, captions
  border: "#1076A8"           # outline buttons use the action blue; other dividers are faint grey
  accent: "#1076A8"           # main action colour (filled buttons)
  accent-hover: "#0B5F87"     # slightly deeper blue (inferred, not measured)
  link: "#007CB0"             # inline links on light
  green: "#26890D"            # brand-green accents, rings and dots in hero art
  teal: "#0D8390"             # secondary accent in graphics
font:
  heading: "Open Sans (light 300) -> free substitute: Open Sans (Google Fonts)"
  body: "Open Sans -> free substitute: Open Sans, fallback Arial/system sans"
  mono: "none observed"
type-scale-px: [12, 14, 16, 18, 20, 24, 28, 40]
weights: [300, 400, 600]
line-height: { body: 1.5 (21-24px at 14-16px), heading: 1.35 (54px at 40px, 42px at 28px) }
radius-px: { small: 3, medium: 8, large: 13, pill: 100 }
spacing-px: [8, 16, 20, 24, 44]
max-content-width-px: 1200   # viewport was 1024 when measured; content ran nearly full width, so this is an estimate
shadow: { card: "0 3px 6px rgba(0,0,0,0.16)", popover: "1px 2px 8px rgba(0,0,0,0.16)" }
```

## Feel
Confident and quiet. A black navigation bar sits over dark, image-led hero areas with very large, thin white headlines, then the page opens into plain white and light-grey bands. The only strong colour is a clear mid-blue on buttons and links, with small green and teal accents appearing in graphic details. It reads as established professional services: spacious, calm, unflashy.

## Colour use
- Black: the top navigation bar, hero bands, and the footer region. Roughly the top screen of most pages is black or near-black.
- White: the majority of content sections. Light grey (#F5F5F5) alternates with it for rhythm; a pale mint band is used occasionally for emphasis.
- Blue #1076A8 is the action colour for filled buttons; #007CB0 is used for text links. Together these cover only a small share of the page.
- Green (#26890D) and teal (#0D8390) show up as decorative rings, dots and small graphic accents, not as button fills.
- Text is pure black on light; on dark it is white for headlines and a warm light grey (#D0D0CE) for nav and body copy.
- Only a light theme with dark hero bands was observed; no user-switchable dark mode.

## Type
One family throughout, a humanist sans. Headlines are set large (40px on desktop) in the light 300 weight, sentence case, no tracking changes, with airy line height (about 1.35). Section titles drop to 28px light; sub-heads use 24px light. Body is 14-16px regular at about 1.5 line height. Buttons use 16px semibold (600). Nav items are 14px regular. Text is never uppercased; line lengths stay moderate with copy blocks limited to roughly 60-75 characters.

## Layout
Full-bleed bands stacked vertically: black header, hero, then alternating white and light-grey sections, then a black footer with a "get in touch" style call-out in 24px light type. The first screen pairs a left-aligned thin headline, one line of supporting text and a pill-shaped button with a decorative circular image on the right. Navigation is a single horizontal row (five top-level menus with chevrons, then search and language selector at the right). Content is generously padded; hero text sits well inset from the edge. On narrow screens the bar collapses and sections stack in one column.

## Components
- Primary button: filled #1076A8, white 16px semibold text, large padding (about 20px by 44px), corner radius 13px, soft shadow (1px 2px 8px at 16% black). Hero buttons are pill-shaped (radius 100px), smaller, in a muted blue on dark.
- Secondary button: white fill with a 1px blue border and blue text, pill shape (cookie dialog "decline" style).
- Links: blue #007CB0, no heavy decoration; on dark backgrounds links stay light grey.
- Navigation: black bar, 14px light-grey labels with small chevrons, search icon and globe/language control on the right.
- Dialog (cookie panel): white card, 8px radius, centred light-weight title around 28px, stacked pill buttons.
- Cards and tiles: image on top with title in light-weight type beneath, minimal borders, at most a faint 3px-6px shadow.
- Forms and code blocks: none prominent on the pages visited.

## Motion
Links and footer items use a 0.3s ease-in transition. Hero imagery fades in on load, so the first paint can look empty for a moment. Elsewhere transitions are the generic "all" with default timing; nothing flashy.

## Do / Don't
- Do use black bands for the header and hero, with white thin (300) headlines.
- Do keep one action colour (#1076A8) for primary buttons and let white space carry the rest.
- Do set headlines in light weight and sentence case; reserve 600 for buttons and small emphasis.
- Do alternate white and #F5F5F5 sections to create rhythm instead of borders.
- Do use green and teal sparingly as graphic accents, never as large fills.
- Don't use heavy shadows, gradients on buttons, or uppercase labels.
- Don't mix more than one typeface; stay with Open Sans or a close humanist sans.
- Don't crowd the hero: one headline, one sentence, one button.
