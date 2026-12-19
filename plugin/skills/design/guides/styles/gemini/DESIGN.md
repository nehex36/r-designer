---
name: Google Gemini style notes
description: A calm, airy, near-white assistant interface with pill-shaped controls, a pale-blue primary action, light-weight rounded sans type and a single large rounded input; the marketing pages go dark and cinematic with huge tight-tracked headlines.
observed_from: https://gemini.google (redirects to https://gemini.google.com/app), https://gemini.google/about/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Google or Gemini. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Google Gemini: style notes

## Tokens

```yaml
color:
  background: "#FAF9F9"        # app canvas, a barely warm off-white
  surface: "#FFFFFF"           # input bar, floating buttons, menus
  surface-alt: "#F2F0F0"       # secondary buttons (e.g. get-app)
  surface-cool: "#F8FAFD"      # disabled/send button fill; marketing cool panels #F0F4FA
  text: "#1F1F1F"              # body and most UI text
  text-strong: "#000000"       # nav labels, icons, marketing body
  text-muted: "#444746"        # footer links, secondary buttons
  text-subtle: "rgba(0,0,0,0.55)"  # icon buttons
  text-disabled: "rgba(16,16,16,0.3)"
  border: "rgba(0,0,0,0.0)"    # app uses almost no borders; separation by fill only
  accent: "#9DD2FF"            # primary action (sign in), pale sky blue with black text
  accent-hover: "#8CC6F7"      # slightly deeper; hover is mostly a shadow/tint change
  link-marketing: "#1A73E8"    # classic blue links on marketing pages
  link-marketing-soft: "#E8F0FE"
  brand-bright-blue: "#078EFB" # highlighted words on marketing pages
  marketing-dark: "#000000"    # hero and nav background on the about pages
  marketing-dark-glass: "rgba(32,33,36,0.7)"
  marketing-text-muted: "#666666"
font:
  heading: "Google Sans Flex / Google Sans -> free substitute: Outfit or Google Sans-like 'Figtree' (system fallback: Helvetica Neue, Arial)"
  body: "Google Sans Text / Google Sans -> free substitute: Figtree or DM Sans (fallback Roboto, Arial)"
  mono: "none observed"
type-scale-px: [12.8, 13, 14, 16, 17, 18, 20, 24, 32, 36, 40, 76]
weights: [320, 400, 500]
line-height: { body: 1.4-1.5 (24px at 16-17px), heading: 1.0-1.2 (44px at 36px; 1.0 at 76px) }
radius-px: { small: 12, medium: 24, large: 32, pill: 9999 }
spacing-px: [4, 6, 8, 12, 16, 24, 32]
max-content-width-px: 760 (chat column and input); ~980 marketing text blocks
shadow: { card: "0 0 10px rgba(0,0,0,0.04)", popover: "0 2px 8px -2px rgba(0,0,0,0.16)" }
```

## Feel
Quiet and spacious. A pale canvas holds one oversized rounded input bar floating in the middle, with a greeting above it in a thin, light-weight face. Everything clickable is a pill or circle, and nothing shouts: the only saturated element on the first screen is the soft blue sign-in pill. The marketing site flips to a black stage with very large, tightly tracked headlines and glassy translucent bars.

## Colour use
The product app is roughly 95 percent off-white and white, with near-black (#1F1F1F) text. Colour appears only in the primary button (pale blue), in the multicolour spark brand mark, and in generated content. Secondary buttons use a warm light grey fill with black text. Sidebar and canvas share the same pale tone, so panels are defined by spacing rather than lines. Marketing pages use black hero areas with white text, white sections below with black text and grey (#666) paragraphs, and bright blue (#078EFB / #1A73E8) for emphasis and links. Dark glass bars (semi-transparent charcoal) sit on top of imagery. A dark theme exists in the app but was not observed.

## Type
A rounded geometric humanist sans throughout. The greeting heading is large (36px) but very light (weight ~320), which gives the airy tone; marketing headings are heavier (500) and much larger (40px section titles, about 76px hero) with negative letter-spacing (about -0.03em on the hero, -0.04em on section titles). Body is 16-17px at 24px line height, sentence case; buttons are 14px weight 500; footers and captions 13px. Marketing intro paragraphs are 20px on 28px line height in mid grey. No uppercase labels or monospace were observed. The marketing site supports right-to-left languages with the same styling mirrored.

## Layout
App shell: a left navigation column about 272px wide (collapsible with a round icon button) and a main area where content is centered in a column of roughly 760px. First screen: greeting vertically centered, large input bar below it, two small pill toggles (Chat / Task) beneath, sign-in and get-app buttons pinned top right. Sidebar lists items as full-width 32px-high pill rows with an icon, with account actions anchored at the bottom. Marketing pages stack full-bleed sections with generous vertical padding, text blocks capped near 980px, and a simple top bar with a menu icon and the logo.

## Components
- Primary button: 36px tall, full pill radius, pale blue fill (#9DD2FF), black 14px/500 label, horizontal padding 12px.
- Secondary button: same shape, fill #F2F0F0, icon on the left.
- Nav rows and icon buttons: transparent, pill or circle, 32-36px, hover shows a soft grey tint; icons are 24px outlined line icons in muted black.
- Input bar: very large pill/rounded container (about 32px radius), white fill, soft hairline shadow, a plus tool button on the left, a mode selector pill ("Auto", 40px tall, 16px padding) and a microphone button on the right; placeholder text in grey 17px.
- Mode toggles (Chat / Task): small 36px pills, transparent until selected, background fades in.
- Menu items: 12px radius, 36px high, 8px side padding.
- Footer: tiny 13px muted links in a single line.
- Marketing: cards with 24-32px radii, translucent white 6 percent fills on black, pill CTAs.

## Motion
Short and smooth. Buttons animate box-shadow over about 0.28s with the standard Material ease curve (0.4, 0, 0.2, 1); toggles fade their background in 0.2s; floating elements fade and slide with 0.2s ease-out. No bouncing or long animations in the app UI.

## Do / Don't
- Do use pill (fully rounded) shapes for every button, row and toggle; reserve 12px for menus and 24-32px for big containers.
- Do keep the canvas off-white (#FAF9F9) with white floating surfaces instead of drawing borders.
- Do use the light weight (around 320) for large friendly greetings and 500 for buttons and marketing headings.
- Do keep a single soft blue as the only filled action colour; everything else is grey or white.
- Do centre the main task in a roughly 760px column with lots of empty space.
- Don't add heavy shadows, gradients on UI chrome, or uppercase labels.
- Don't use sharp corners or square buttons.
- Don't mix more than one accent; reserve bright blue for links and highlighted words on marketing pages, on black backgrounds.
