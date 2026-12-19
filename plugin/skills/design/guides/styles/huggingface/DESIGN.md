---
name: Hugging Face style notes
description: A friendly, utilitarian developer-community look: crisp white pages with cool-grey hairlines and small rounded cards, broken up by one large near-black hero panel with a playful yellow emoji mascot.
observed_from: https://huggingface.co, https://huggingface.co/models
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Hugging Face. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Hugging Face: style notes

## Tokens

```yaml
color:
  background: "#ffffff"        # main page background
  surface: "#ffffff"           # cards and panels sit on white, separated by borders
  surface-subtle: "#f3f4f6"    # tags, chips, hover fills
  surface-dark: "#0b0f19"      # large hero panel and dark showcase blocks
  text: "#000000"              # body and headings on light (pure black)
  text-on-dark: "#ffffff"
  text-muted: "#6b7280"        # meta lines, counts, captions
  text-soft: "#9ca3af"         # placeholders, inactive controls
  text-strong-grey: "#374151"  # secondary body text
  border: "#e5e7eb"            # the dominant hairline (card edges, dividers)
  border-light: "#f3f4f6"      # card outlines on listing pages
  border-dark-button: "#4b5563"  # outline of ghost buttons on the dark hero
  accent: "#ffd21e"            # mascot yellow, used for the logo mark and small highlights
  accent-action: "#111827"     # primary button fill (near-black navy-grey)
  accent-orange: "#f97316"     # occasional small orange badges / indicators
  overlay-white-10: "rgba(255,255,255,0.10)"  # glass chips on the dark panel
  overlay-white-80: "rgba(255,255,255,0.80)"
font:
  heading: "Source Sans Pro -> free substitute: Source Sans 3 (Google Fonts), fallback system-ui"
  body: "Source Sans Pro -> free substitute: Source Sans 3 (Google Fonts), fallback system-ui"
  mono: "system monospace stack -> free substitute: JetBrains Mono or ui-monospace"
type-scale-px: [12, 14, 15, 16, 18, 20, 30, 48, 60]
weights: [400, 600, 700]
line-height: { body: 1.5, heading: 1.0 to 1.4 }
radius-px: { small: 4, medium: 8, large: 25, pill: 9999 }
spacing-px: [4, 8, 12, 16, 22, 32, 64]
max-content-width-px: 1024   # inner container; listing pages are about 1010 wide with 16px side padding
shadow: { card: "0 1px 2px rgba(0,0,0,0.05)", popover: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)" }
```

## Feel
It reads as a practical tool made by friendly people. Most of the page is plain white with thin grey outlines and small text, like a dense catalogue, while the home page opens with one huge dark rounded panel that contains the headline on the left and a faux interface of filter chips and model lists on the right. A cheerful yellow smiling emoji mascot is the only strong colour on the first screen, which keeps the tone warm instead of corporate.

## Colour use
Light mode dominates: roughly 95 percent of surfaces are transparent over white, with text in pure black and a ladder of cool greys (grey-400 to grey-700) for everything secondary. Borders are almost always the light grey hairline. The dark navy-black (#0b0f19) appears as a single large hero container with big corner rounding; inside it, white text, translucent white chips and grey outlines. Yellow is reserved for the mascot; orange appears in a few tiny badges. Links in body text are black or grey rather than blue; colour is not used to mark links in listings.

## Type
One humanist sans (Source Sans) in 400, 600 and 700. The hero headline is about 48 px bold with tight 1.0 line height, in white on the dark panel; some marketing headings reach 60 px. Section and card titles are 18 to 20 px semibold with a 28 px line height. Most UI text is 14 to 16 px, and metadata is 12 to 14 px in muted grey. No letter-spacing, no uppercase labels; sentence case everywhere. Model names on cards are set at about 15 px and often use slash-separated owner/name strings.

## Layout
Centered container around 1024 px with 16 px gutters. The top bar is a single row: logo and wordmark, a rounded search field with a keyboard hint, then plain text links with tiny icons (Models, Datasets, Spaces, Docs, Pricing), and on the right a text "Log In" and a dark pill "Sign Up". The home hero is a wide panel with about 64 px internal padding, two columns (copy and CTAs left, interface mock right). Listing pages use a left filter column and a main column of bordered rows or two-up cards. Sections are separated by generous whitespace rather than coloured bands. On narrow screens the nav collapses and cards stack to one column.

## Components
- Primary button: near-black fill, white text, pill or 8 px radius, about 40 px tall, 20 px horizontal padding.
- Ghost button (on dark): transparent, 1 px grey outline, white text, fully rounded, with a soft large shadow; sits beside an underlined text link.
- Secondary buttons on light: transparent with 1 px #e5e7eb border, 8 px radius, grey text, 12 px side padding, subtle inset shadow.
- Cards: 1 px light-grey border, 8 px radius, white background, faint 1 px shadow; title, one-line description, then a row of small grey meta items with icons (downloads, likes, updated time).
- Chips and tags: small (12 to 14 px text), 4 to 6 px radius or pill, pale grey fill or outline, often with a tiny logo or emoji.
- Search input: rounded, light border, grey placeholder, keyboard shortcut badge at the right.
- Avatars: circles (50 percent radius) and emoji marks for organisations.
- Footer and code blocks: plain, light; code appears in grey-filled monospace boxes.

## Motion
Generic quick transitions on interactive elements (colour, background, border); no dramatic animation observed. Hover states lighten or darken fills by one grey step.

## Do / Don't
- Do keep pages white with 1 px #e5e7eb outlines; separate content with borders and space, not heavy fills.
- Do use one dark rounded panel (#0b0f19, about 25 px radius) as the single dramatic hero moment.
- Do use a single humanist sans with weights 400, 600, 700 and sentence-case copy.
- Do keep body links black or grey and let icons and emoji carry personality.
- Do use yellow sparingly, ideally only for the mascot or a tiny highlight.
- Don't add gradients, large drop shadows or bright blue links to ordinary content.
- Don't use uppercase tracking-heavy labels or serif display type.
- Don't make cards taller or louder than their metadata; keep them compact and scannable.
