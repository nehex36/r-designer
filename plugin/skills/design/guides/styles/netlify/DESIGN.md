---
name: Netlify style notes
description: A warm, light, friendly developer-platform look with a warm off-white page, near-black ink, a single bright aqua accent on pill buttons, tight bold headlines and colourful illustrated hero art.
observed_from: https://www.netlify.com/ ; https://www.netlify.com/pricing/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Netlify. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Netlify: style notes

## Tokens

```yaml
color:
  background: "#F7F6F4"   # main page background, warm off-white
  surface: "#FFFFFF"      # cards, panels, secondary buttons
  surface-alt: "#F0EEEA"  # soft section bands, chips
  text: "#131619"         # body and headings, near-black with a cool tint
  text-muted: "#56534C"   # secondary copy (warm grey)
  text-subtle: "#736F67"  # small labels, eyebrow text
  text-disabled: "#B8B4AD" # placeholder / faint text, many small strings
  border: "#E7E5E0"       # hairlines on cards and dividers
  accent: "#01D4E5"       # primary action colour, aqua/cyan
  accent-hover: "#00B8C8" # slightly deeper aqua (estimated; hover is a 0.2s colour shift)
  success-tint: "rgba(0,170,100,0.18)"  # translucent green chip background
  success-text: "#007A4D" # green text on success chips (approximate)
  dark: "#131619"         # dark buttons / dark panels
font:
  heading: "Systemia (proprietary geometric sans) -> free substitute: Inter or Plus Jakarta Sans"
  body: "Systemia -> free substitute: Inter, fallback system-ui"
  mono: "IBM Plex Mono (free, Google Fonts), used for small uppercase-style labels and code"
type-scale-px: [10, 12, 14, 15, 16, 17, 26, 32, 40, 55, 72]
weights: [400, 500, 600]
line-height: { body: 1.5, heading: 1.0 }
radius-px: { small: 8, medium: 12, large: 20, pill: 360 }
spacing-px: [4, 8, 10, 12, 17, 20, 32, 48, 96]
max-content-width-px: 1009
shadow: { card: "0 12px 40px -12px rgba(19,22,25,0.12)", popover: "0 10px 20px -5px rgba(19,22,25,0.06)" }
```

## Feel
Optimistic and approachable rather than cold-technical. A warm cream page, ink-black type and one electric aqua accent make it instantly recognisable, while the hero is a big rounded panel filled with a vivid, painterly collage of tiny figures building colourful blocks. Headlines are heavy, very tightly tracked and set at line-height equal to font size, giving a confident, compact feel.

## Colour use
Roughly 85 percent of the page is warm neutrals: the page ground #F7F6F4 with white cards and #F0EEEA bands, separated by #E7E5E0 hairlines. Ink #131619 carries nearly all headings and body text; muted warm greys handle secondary text. The aqua #01D4E5 appears almost only on primary calls to action (Sign up, Dashboard, Start building) with dark text on top, never as large fills of text. Colour richness is saved for illustration and the hero artwork. Small translucent green chips mark status or positive labels. Only a light mode was observed.

## Type
One proprietary geometric sans for everything, with IBM Plex Mono for tiny section labels (12px, weight 600, slight positive tracking, muted grey) and code. Display headlines run 55 to 72px at weight 600 with strong negative tracking (about -0.04em) and line-height 1.0; sub-headings 26 to 32px, tracking -0.02em. Body is 14 to 16px at weights 400 to 500, line-height 1.5. Headlines break onto short lines; paragraphs stay under about 60 characters wide.

## Layout
Centred container about 1009px wide inside generous side gutters; sections are separated by roughly 96px of vertical padding. The first screen is a large rounded (about 20-30px) illustrated panel with a left-aligned headline, one short paragraph and two pill buttons, followed by a muted row of customer logos in grey. Pricing uses side-by-side plan cards on a white surface. On narrow screens the nav collapses to search and menu icons, and hero art sits behind or below the copy.

## Components
- Buttons: pill-shaped (radius 360px), 15px text, weight 500, padding 10px 17px, 2px border. Primary is aqua fill with dark text; secondary is white fill with dark text and a transparent or dark border. Colour transitions over 0.2s with an ease-out curve.
- Navigation: slim top bar with the wordmark left, icon buttons right on small screens; dark ink links, no heavy chrome.
- Cards: white, 1px #E7E5E0 border, radius 12 to 20px, padding about 20px, soft low-offset shadow.
- Chips/badges: fully rounded, translucent tint backgrounds.
- Cookie banner: white rounded card with outlined and aqua pill buttons.
- Footer: not studied in depth; expect quiet neutral columns.

## Motion
Restrained. Buttons and borders ease colour changes over 0.2s with cubic-bezier(0.33, 1, 0.68, 1). Most movement lives in the hero illustration rather than in interface chrome.

## Do / Don't
- Do use the warm off-white ground with white cards; avoid pure-white full pages.
- Do reserve aqua for the single primary action per view, with near-black text on it.
- Do use pill buttons and generously rounded cards (12 to 20px).
- Do set big headlines at weight 600, line-height 1.0 and about -0.04em tracking.
- Do use a small monospace label above or beside sections for hierarchy.
- Don't use heavy shadows or dark gradients; keep depth to hairlines and soft low shadows.
- Don't introduce extra saturated UI colours; let illustration carry colour.
- Don't use sharp corners or tight, thin type for headlines.
