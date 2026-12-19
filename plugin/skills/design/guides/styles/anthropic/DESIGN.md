---
name: Anthropic style notes
description: A warm, paper-like editorial look: cream backgrounds, near-black ink, a literary serif for big statements, a clean geometric sans for everything else, and pill-shaped quiet controls.
observed_from: https://www.anthropic.com/ , https://www.anthropic.com/news
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Anthropic. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Anthropic: style notes

## Tokens

```yaml
color:
  background: "#FAF9F5"   # main page background, warm off-white
  surface: "#F5F4ED"      # cards, pills, buttons (slightly deeper cream)
  surface-alt: "#E8E6DC"  # placeholders, image wells, tags, hairline fills
  text: "#141413"         # headings and body, warm near-black
  text-secondary: "#3D3D3A"   # nav and pill labels
  text-muted: "#5E5D59"   # captions, metadata, small links
  text-subtle: "#87867F"  # tertiary labels, dates
  text-faint: "#B0AEA5"   # disabled / footer fine print
  border: "#DEDCD1"       # hairline dividers and card outlines
  border-soft: "#E8E6DC"  # pill outlines
  dark-background: "#141413"  # footer and dark feature bands
  dark-text: "#FAF9F5"
  dark-border: "#3D3D3A"
  accent: "#141413"       # the main action colour is plain ink (dark pill, light text)
  accent-hover: "#30302E"
font:
  heading: "a literary serif (display statements) -> free substitute: Newsreader or Source Serif 4"
  heading-ui: "a clean humanist/geometric sans, bold -> free substitute: DM Sans or Inter"
  body: "a clean geometric sans -> free substitute: DM Sans or Inter"
  mono: "a proprietary mono (rare) -> free substitute: JetBrains Mono or ui-monospace"
type-scale-px: [11, 13, 14.4, 16.4, 20.8, 29.5, 34.3, 48]
weights: [350, 400, 700]
line-height: { body: 1.53, heading: 1.2 }
radius-px: { small: 4, medium: 8, large: 16, pill: 9999 }
spacing-px: [4, 8, 12, 16, 24, 32, 48, 64, 96]
max-content-width-px: 1920   # outer wrapper; reading and card content sit well inside it
shadow: { card: "none", popover: "0 0 0 2px #FAF9F5 (ring only)" }
```

## Feel
The site reads like a printed magazine page rather than a tech product page. Everything sits on warm cream paper in near-black ink, with almost no saturated colour in the chrome; any colour comes from illustrations and photography. A serif voice for statements paired with a sober sans for UI gives it a thoughtful, calm, institutional tone. It is flat: no shadows, almost no gradients, hairline borders only.

## Colour use
- About 90 percent of the page is the cream background (#FAF9F5) with the slightly deeper cream (#F5F4ED) for cards and pills, and the sand tone (#E8E6DC) for image placeholders and tags.
- Text is overwhelmingly #141413. Greys step down in warm tones (#5E5D59, #87867F, #B0AEA5); never use a cool or blue-grey.
- The one dark moment is the footer and occasional feature bands in #141413 with cream text and #3D3D3A dividers.
- There is no bright accent colour in the interface. Emphasis comes from weight, size, and ink-on-cream contrast. Warm illustrative colours (terracotta, clay, olive) can appear inside artwork only.
- Light mode is the primary mode; dark appears only as bands, not as a full theme.

## Type
- Large intro statements use the serif at light-to-regular weight (350-400), about 34px with slight negative letter-spacing (about -0.01em) and generous leading (1.3). Sometimes a first sentence is set in a bold sans and the rest in lighter grey serif, mixing voices in one paragraph.
- Section titles are the bold sans (700), about 29px with 1.2 leading; card titles 20.8px bold.
- Body copy is 16px at about 1.53 line height. Meta text (dates, categories, nav) is 13px with a small positive tracking (about 0.01em) in muted grey.
- Occasional large decorative display headings are serif, uppercase, 48px with very wide tracking (about 0.2em). Use sparingly.
- Keep line lengths around 60-75 characters; paragraphs sit in narrow columns even on wide screens.

## Layout
- A full-bleed wrapper up to 1920px with generous side margins (about 24px on tablet, more on desktop); content is a clean multi-column grid, commonly two columns of equal cards (about 450px each at 1024 wide) or a single wide lead item.
- Section rhythm is airy: 64-96px between major blocks, 16-24px gaps within card grids.
- First screen: a slim top bar (wordmark on the left in a wide, geometric uppercase style, a pill CTA, a search icon button and a menu icon button on the right), then a big serif statement, then a large rounded media block.
- On mobile the nav collapses into the icon buttons, the grid becomes one column, and media keeps its rounded corners.

## Components
- **Pill buttons / chips:** height about 36px, padding 8px 16px (12px right when an arrow icon is present), 13px text, fully rounded, 1px #E8E6DC border, #F5F4ED fill, #3D3D3A text. Hover darkens the border and may add a faint ring. Primary CTA is the inverse: #141413 fill, #FAF9F5 text, same pill shape.
- **Icon buttons:** small circular or softly rounded squares with the same cream fill and hairline border.
- **Links:** muted grey 13px text, darkening to ink on hover; underline appears only in running prose.
- **Cards:** no shadow; either transparent with a media block above and text below (16px gap), or a #F5F4ED tile with 4px radius. Media corners are 8-16px. Metadata row (category plus date) sits above the title in small muted type.
- **Tags/categories:** small sand-coloured (#E8E6DC) fills, 4px radius, 11-13px text.
- **Dividers:** 1px #DEDCD1 lines between list rows; lists of news are simple rows with date, category and bold title.
- **Footer:** full-width #141413 with cream text, multi-column link lists in 13-16px, hairline #3D3D3A separators.

## Motion
Subtle. Hover and focus transitions on borders, box-shadow rings and colour run 150-200ms with ease-in-out. No parallax or bouncy effects; media may fade or play quietly as video.

## Do / Don't
- Do keep the cream-and-ink palette; stay with warm greys.
- Do pair a serif statement with a sans UI; keep headings light-serif or bold-sans, never mid-weight mixes.
- Do use fully rounded pill controls with hairline borders and 13px labels.
- Do leave large empty margins and let images and illustration carry colour.
- Don't use drop shadows, gradients, glassmorphism or neon accents.
- Don't use pure white or pure black backgrounds; use #FAF9F5 and #141413.
- Don't use big radii on cards (keep 4-16px); reserve full pills for buttons.
- Don't add a coloured primary button; the primary action is dark ink on cream.
