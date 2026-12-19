---
name: Perplexity style notes
description: A calm, quiet, off-white interface in deep teal-ink text with one muted teal accent, where the product app is tiny-radius, low-contrast and tool-like, while the marketing pages switch to huge tight serif headlines on warm cream with dark panels and occasional yellow and violet blocks.
observed_from: https://www.perplexity.ai ; https://www.perplexity.ai/hub
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Perplexity. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Perplexity: style notes

## Tokens

```yaml
color:
  background: "#FBFBFB"        # app shell and home (near-white, neutral)
  background-marketing: "#FAF8F5"  # warm cream on marketing/hub pages
  surface: "#FFFFFF"           # input card, popovers, light cards
  surface-subtle: "rgba(28,28,28,0.07)"  # soft grey fill for secondary buttons, hover rows
  surface-dark: "#1A1D20"      # dark feature panels on marketing pages
  surface-dark-deep: "#15171B" # darkest buttons / footers
  text: "#0B2833"              # deep teal-ink; used for nearly all text
  text-muted: "rgba(11,40,51,0.75)"
  text-faint: "rgba(11,40,51,0.5)"
  border: "rgba(11,40,51,0.15)"  # hairline, same ink at low alpha
  border-subtle: "rgba(11,40,51,0.07)"
  accent: "#016A71"            # muted deep teal; links, small highlights, primary fill
  accent-hover: "#014E54"      # slightly darker teal (inferred)
  on-dark-text: "#FFFFFF"
  marketing-grey-1: "#E7E9EE"  # light dividers/text on dark
  marketing-grey-2: "#DBDEE3"
  highlight-yellow: "#F7D63C"  # occasional bold marketing block
  highlight-violet: "#433075"  # occasional bold marketing block
font:
  heading: "custom humanist serif (wide cut for section heads, narrow cut for hero) -> free substitute: Newsreader or Source Serif 4; narrow hero: Playfair Display / Fraunces"
  body: "custom clean grotesque sans -> free substitute: Inter or system-ui"
  mono: "ui-monospace, SFMono-Regular, Menlo, monospace"
type-scale-px: [12, 13, 14, 16, 26, 40, 61, 130]
weights: [400, 500, 600]
line-height: { body: 1.5, heading: 1.05-1.5 }
radius-px: { small: 8, medium: 10, large: 20, pill: 9999 }
spacing-px: [4, 6, 8, 12, 16, 24, 32, 48]
max-content-width-px: 1014   # marketing column; chat/answer column about 768; narrow forms 448
shadow: { card: "0 1px 2px rgba(0,0,0,0.05)", popover: "soft ring of 1px ink-alpha plus a faint 0 4px 12px blur" }
```

## Feel
The product feels like a quiet reading room: almost no colour, hairline borders, small 14-16px sans text and a lot of empty space around a single large input. Text is never pure black in the app but a dark blue-green ink, which gives everything a slightly cool, scholarly tone. The marketing site is the opposite in scale: enormous condensed serif headlines, warm paper background, and a few saturated blocks (dark slate, mustard yellow, violet) for rhythm.

## Colour use
App: roughly 95 percent neutral. Off-white page (#FBFBFB), white input card, text in the teal-ink at full, 75 and 50 percent opacity to make hierarchy instead of using different greys. Borders are the same ink at 15 percent (very frequent) or 7 percent. The teal accent (#016A71) is used sparingly: one filled primary control and a few links. Marketing: cream background, ink headings, dark slate (#1A1D20) panels with white and light-grey text, teal for links and small labels, with yellow and violet as full-bleed accent cards. A dark mode exists for the app but was not measured here.

## Type
App headline ("greeting" above the input) is only 26px, regular weight, line-height 1.5, slight negative tracking (-0.13px), centred. Sidebar and menu items are 14px regular, captions 12px, buttons 14px weight 500. Marketing headings use a serif at regular weight with -1px tracking (40px section titles, 61px feature titles) and the hero goes to about 130px in a narrow serif at weight 600 with line-height near 1.05. Body text is left-aligned, line-height 1.5, comfortable measure under about 70 characters. Sentence case throughout, no all-caps labels.

## Layout
App: fixed left sidebar (new session, automations, artifacts, plugins, more; lists for projects and sessions at the bottom with sign-in and plan button), main area empty except a centred icon, greeting and a wide input card about 768px max. Header actions are small icon buttons at top right. Marketing: centred column about 1000px, very tall sections separated by generous vertical space, alternating light and dark bands, large headline left with short supporting paragraph. On narrow screens the sidebar collapses to icons/menu and columns stack.

## Components
- Sidebar items: 14px, transparent, 10px radius, 8px horizontal padding, subtle grey fill on hover; keyboard shortcut hints shown right-aligned in faint ink.
- Input card: white, 1px ink-alpha border, about 20-26px radius, a bottom row with a plus button, a pill segmented control (Search / Computer), a model picker, mic icon and a round dark submit button.
- Buttons: secondary = soft grey fill (7 percent), ink text, 10px radius, 12px padding, weight 500; small pill buttons (9999px) for plan or search chips; primary on marketing = near-black (#15171B) fill with white text.
- Links: ink or teal, no heavy underline in nav.
- Cards (marketing): 20px radius, solid fills in dark slate, yellow or violet.
- Cookie notice: small floating card bottom right with a dark Accept and grey Decline pair.
- Icons: thin outline, about 16-20px, ink colour.

## Motion
Short and soft: 0.15s ease for hover and colour, 0.2-0.3s with standard ease-out curves (cubic-bezier 0.4,0,0.2,1) for panels, and a bouncier 0.5s spring-like curve for a few popping elements. No heavy parallax in the app.

## Do / Don't
- Do use the teal-ink for all text and vary opacity (100/75/50) for hierarchy.
- Do draw separation with 1px low-alpha ink borders, not shadows.
- Do keep the app UI small (14-16px) with 10px radii, and one big centred input as the focal point.
- Do use huge tight serif headlines only on marketing pages, on cream paper.
- Do keep the accent teal rare; one filled control per view.
- Don't use pure black text or saturated colours inside the app shell.
- Don't use heavy shadows, gradients or bold weights above 600.
- Don't mix the serif into dense product UI; it is for display headings only.
