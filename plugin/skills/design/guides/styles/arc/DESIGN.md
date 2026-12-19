---
name: Arc style notes
description: A soft, playful-but-refined browser-maker look, with a near-black hero carrying a tight high-contrast serif headline, then bright white sections of airy sans text, pill controls and faint inset-shadowed tiles.
observed_from: https://arc.net/ (farewell/landing page), https://resources.arc.net/ (help center)
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Arc or The Browser Company. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Arc: style notes

## Tokens

```yaml
color:
  background: "#0B0B0B"        # hero / page base (near-black)
  background-light: "#FFFFFF"  # all content sections below the hero
  surface: "#FFFFFF"           # cards on white; tiles are tinted with rgba(0,0,0,0.03)
  surface-tint: "rgba(0,0,0,0.03)"   # most common fill: faint grey tile
  surface-tint-strong: "rgba(0,0,0,0.08)"
  surface-on-dark: "rgba(255,255,255,0.12)"  # ghost pill button on the hero
  text: "#000000"              # primary on light
  text-body: "#1A1A1A"
  text-secondary: "rgba(0,0,0,0.68)"
  text-muted: "rgba(0,0,0,0.5)"   # inactive tabs/pills use 0.55
  text-on-dark: "#FFFFFF"
  text-on-dark-muted: "#7F7F7F"
  border: "rgba(0,0,0,0.05)"   # hairline 0.5px
  border-strong: "#D2D2D2"     # 1px, rare
  accent: "#000000"            # actions are monochrome: black outline / black fill
  accent-hover: "rgba(255,255,255,0.2)"   # on dark ghost button (hover lightens)
  window-dots: ["#FF5F57", "#FEBC2E", "#28C840"]   # only in decorative mock window chrome
  help-text: "#2F3941"         # help-center body text
font:
  heading: "Exposure VAR (high-contrast display serif) -> free substitute: Fraunces or Playfair Display (tight tracking)"
  body: "ABC Oracle (clean grotesque sans) -> free substitute: Inter or DM Sans"
  ui-system: "SF Pro Text / system-ui for dense mock-UI text"
  help-center: "Marlin Soft -> free substitute: Nunito Sans"
  mono: "ABC Favorit Mono -> free substitute: JetBrains Mono or system ui-monospace"
type-scale-px: [11, 13, 14, 15, 16, 17, 20, 22, 38, 48, 76]
weights: [350, 400, 500, 600, 700]   # body sans is a light-ish 350 on a variable axis
line-height: { body: 1.4, heading: 1.14 }
radius-px: { small: 3, medium: 8, large: 12, pill: 999 }   # also 5, 6, 10 and 50% for dots/avatars
spacing-px: [4, 8, 9, 14, 16, 24, 48, 82, 96]
max-content-width-px: 1010
shadow:
  card: "inset 0.5px 1px 4px rgba(0,0,0,0.05), inset 0 0 0 0.5px rgba(0,0,0,0.12)"
  popover: "0 20px 70px rgba(0,0,0,0.4), 0 1.5px 0 rgba(255,255,255,0.5)"
```

## Feel
Calm and a little theatrical. A black opening panel with an oversized serif headline gives way, through a scalloped/wavy edge, to a clean white page of light-weight sans text. Everything interactive is a rounded pill; tiles are barely-there grey with inner hairline shadows, so the page feels tactile rather than flat. The only saturated colour comes from illustrations and fake window chrome, never from the UI itself.

## Colour use
The page is two-tone: the first screen (about 560px) is near-black with white text, the remaining ~5000px are white with black text at several opacities. Hierarchy is made by opacity (1, 0.85, 0.68, 0.55, 0.5) rather than by different greys. Borders are 0.5px black at 5%. There is no brand-coloured button; the accent is black itself. Bright hues appear only inside screenshots/illustrations and the three traffic-light dots. The help center is a plain white page with slate text (#2F3941).

## Type
H1 is a heavy-ish (600) serif at about 76px with strong negative tracking (-0.057em) and a tight 1.14 line height, centred. Subheads (38px) and links/lead copy (20px) use the light sans at weight 350 with negative tracking (about -0.03em). Small copy is 13-15px, with 11px for micro labels in mock UI. Lowercase/sentence case throughout; no all-caps labels. Body paragraphs are centred and kept to roughly 30-40 characters wide in the hero. Mono appears only for tiny technical labels.

## Layout
Single centred column, content up to about 1010px inside a 1024+ viewport, with large horizontal padding (about 82px) and 96px section top padding. Sections stack vertically; a feature list is navigated by a row of pill tabs, each feature getting a tall (430-560px) section. The hero is centred text with one ghost pill button. A fixed bottom bar offers a secondary download action with an outlined button. Mobile collapses to one column; the pill tab row stays horizontal.

## Components
- Ghost pill button (on dark): rgba(255,255,255,0.12) fill, white 16px text, 60px radius, padding 14px 24px 16px, no border; background transitions in 0.15s.
- Outline button (on light): 12px radius, 1px black ring made with box-shadow, 0 24px horizontal padding, 18px text, transparent fill.
- Pill tabs: 999px radius, 9px 16px padding, 15px text; active is full-colour text, inactive is 55% opacity.
- Tiles/cards: 8-12px radius, 3% black fill, hairline inset border and soft inset shadow; mock browser windows use a big 70px blur drop shadow.
- Links: same sans, underline colour fades in 0.15s on hover.
- Help center: plain Zendesk-like layout, 15px body, 32px bold h1, 15px-radius search field, white background.
- Decorative: wavy/scalloped section divider between dark and light areas; avatars and dots use 50% radius.

## Motion
Short 0.15s colour/background-colour transitions on buttons and link underlines. The page uses scroll-driven reveals for the feature sections and animated mock-UI illustrations; keep motion subtle and eased.

## Do / Don't
- Do pair a tight display serif headline with a light, slightly condensed-tracking sans.
- Do use pills (999px) for tabs and ghost buttons, 8-12px radius for tiles.
- Do build hierarchy from black at different opacities on white, not new hues.
- Do use hairline 0.5px borders and faint inner shadows to give surfaces depth.
- Do open with a near-black hero, then switch to white for content.
- Don't add a coloured CTA; keep actions black, outlined or ghost.
- Don't use heavy drop shadows except on hero-level floating windows.
- Don't use all-caps or wide letter-spacing; tracking on large text is negative.
