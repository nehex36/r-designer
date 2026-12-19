---
name: GitHub style notes
description: A calm, utilitarian developer look. Marketing pages alternate a bright white, green-tinted canvas with near-black sections lit by a single green action colour, while the product pages are dense, cool-grey, hairline-bordered and built around a 14px body.
observed_from:
  - https://github.com/
  - https://github.com/features
  - https://github.com/torvalds/linux
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by GitHub. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# GitHub: style notes

## Tokens

```yaml
color:
  background: "#ffffff"      # light marketing home and repository pages
  surface: "#f2f5f3"         # marketing: soft green-grey chips, panels (most common filled bg)
  surface-subtle: "#f9fbf9"  # marketing: very faint panel / selected chip
  surface-app: "#f6f8fa"     # product UI: muted panels, default buttons, table headers
  text: "#1f2328"            # product body text (marketing headings and links use pure #000000)
  text-muted: "#58635b"      # marketing secondary copy (green-tinted grey)
  text-muted-app: "#59636e"  # product secondary text (blue-tinted grey), the most frequent text colour on repo pages
  border: "#d2d9d4"          # marketing hairlines
  border-app: "#d1d9e0"      # product hairlines (by far the most frequent border)
  accent: "#08872b"          # marketing primary CTA fill
  accent-hover: "#0d6731"    # darker green seen on marketing borders/hover states
  accent-app: "#1f883d"      # product primary button
  accent-app-hover: "#1c8139"
  link: "#0969da"            # product links, focus ring, info blue
  button-default-hover: "#eff2f5"
  tab-indicator: "#fd8c73"   # coral 2px underline under the active repository tab
  danger: "#d1242f"
  attention: "#9a6700"
  done: "#8250df"            # purple for completed/merged states
  counter-bg: "rgba(129,139,152,0.12)"  # pill counters next to Star/Fork
  ghost-fill: "rgba(0,0,0,0.06)"        # marketing secondary button on light
  # dark marketing sections (/features renders fully dark)
  dark-background: "#000000"  # most frequent fill on the dark page
  dark-page: "#0d1117"        # body colour under dark mode
  dark-surface: "#0d3024"     # deep green card/panel fill
  dark-surface-2: "#0f1511"
  dark-border: "#353d37"      # stronger divider
  dark-border-muted: "#191f1b"
  dark-text: "#ffffff"
  dark-text-muted: "#a4aea6"
  dark-accent-glow: "#5fed83" # bright mint used for a highlighted border/dot
  dark-ghost-fill: "rgba(255,255,255,0.12)"  # secondary CTA on dark
  # decorative only (thin multicolour divider band on the home page)
  deco: ["#0fbf3e", "#0377ff", "#c898fd", "#ff80d2"]
font:
  heading: "Mona Sans (variable, weights 440-480 for display) -> free substitute: Mona Sans is published under an open font licence; otherwise Inter (Google Fonts) at 450-500"
  body: "Mona Sans VF, then -apple-system / Segoe UI / Noto Sans / Helvetica / Arial -> free substitute: Inter, or the system-ui stack"
  mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, Liberation Mono -> free substitute: JetBrains Mono or IBM Plex Mono (Google Fonts)"
type-scale-px: [12, 14, 16, 18, 20, 22, 28, 32, 34, 40, 56, 64]
weights: [400, 440, 460, 480, 500, 600]
line-height: { body: 1.5, small: 1.5, display: 1.1, h2: 1.2, h3: 1.4, app-title: 1.5 }
radius-px: { small: 4, medium: 6, large: 8, card: 12, nav-pill: 24, pill: 9999, icon-button: "50%" }
spacing-px: [4, 6, 8, 12, 16, 24, 32, 48, 64, 80, 96]
max-content-width-px: 1280   # outer frame; text/section columns at 960, repo page column ~1012
shadow:
  card: "none on marketing; product buttons use 0 1px 0 rgba(31,35,40,0.04)"
  popover: "0 0 0 1px rgba(209,217,224,0.25), 0 6px 12px -3px rgba(37,41,46,0.04), 0 6px 18px rgba(37,41,46,0.12)"
  dialog: "layered soft stack: 0 8px 16px -4px, 0 4px 32px -4px, 0 24px 48px -12px, 0 48px 96px -24px, all rgba(37,41,46,0.08)"
```

## Feel
Two personalities share one skeleton. The marketing side is airy and editorial: huge, slightly light-weight display type, lots of white (or black) space, very few colours, and a single saturated green for the action. The product side is a dense tool: 14px text, hairline grey borders everywhere, 6px corners, almost no shadow, and colour reserved for meaning (blue links, green "go", red danger, purple done). What ties them together is restraint: flat fills, one-pixel lines and a variable sans used at unusual in-between weights.

## Colour use
- **Light marketing (home):** pure white page, black headings and nav, secondary copy in a grey that leans slightly green (#58635b). Filled shapes are mostly the pale green-grey #f2f5f3 (chips, toggles) and #f9fbf9. Green #08872b appears only on primary CTAs and small highlights, covering well under 2% of the screen. A thin four-colour band (green, blue, lilac, pink) acts as a decorative divider; it is ornament, not a palette for UI.
- **Dark marketing (features):** body near-black #0d1117 with large pure-black blocks; feature panels in a deep forest green #0d3024; borders in green-tinted charcoals (#353d37, #191f1b). Text is white with #a4aea6 for descriptions. The same green CTA is reused; secondary CTA is translucent white (12%). A mint #5fed83 is used sparingly as a glow/highlight.
- **Product (repository):** white page under a **black** top bar (when signed out), cool grey text pair #1f2328 / #59636e, borders #d1d9e0, muted panels #f6f8fa. Links are blue #0969da with no underline. The only warm note is a coral 2px underline marking the active tab. The repo page follows the OS colour scheme, so a dark product theme also exists (it uses #0d1117 and #f0f6fc as page and text).
- Neutrals differ by context: marketing greys are tinted green, product greys are tinted blue. Keep each page to one family.

## Type
- One variable sans for everything. Display headings sit at 56px with line-height 1.1 and an unusually light weight around 440, which gives a smooth, not shouty, headline. Section headings 40px / 1.2 at ~460; card titles 22px / 1.4 at ~480; occasional 28px / 34px intermediate sizes and a 64px stat.
- Marketing paragraphs are 16-18px, line-height 1.5, with a small positive tracking (about 0.01-0.015em) and muted colour. Body copy in product UI is 14px / 21px, weight 400; labels and buttons step to 500, emphasis to 600.
- Sentence case throughout; no all-caps headings, no negative tracking measured on headings.
- Small text is 12px / 18px (counts, metadata, file sizes). Counters are 12px / 600 inside a tinted pill.
- Code and file content use the platform monospace stack at 12px / 18px in the repo view.
- Text columns on marketing pages are capped around 600-960px, so lines stay well under ~80 characters.

## Layout
- Outer frame max 1280px; inner text and section blocks commonly capped at 960px; the repo content column at roughly 1012px.
- Sticky top bar 68px tall; on marketing it is white (light) with the nav items as plain text that become soft 24px-radius pills on hover; on the signed-out repo page it is solid black with white text.
- Marketing sections breathe: vertical paddings of 48-96px, flex/grid gaps of 32, 48 and 96px between blocks, 12-16px inside cards.
- First screen of the home page: centred large headline, a muted supporting line, two buttons side by side (filled green + light ghost), then a wide product screenshot framed in a rounded panel.
- Product pages are a two-column layout: wide file table/README on the left, narrow metadata sidebar on the right. File table rows are 40px tall with hairline separators. Repo tabs are a horizontal underline nav 32px tall.
- Common inner paddings: 8, 16, 24px; 60-64px edge gutters on wide marketing sections.

## Components
- **Primary button (marketing):** green #08872b fill, white text, 14px/400, padding 6px 20px, height ~43px, radius 6px, 1px transparent border. Background and border colour ease over 0.2s.
- **Secondary button (marketing):** 6% black fill (12% white on dark), 1px #d2d9d4 border, same size and radius.
- **Header buttons:** 32px tall, padding 0 12px, 16px text, 6px radius; sign-up is a solid black (or white on the black bar) chip, sign-in is text only.
- **Segmented / step chips:** fully rounded pills, 42px tall, padding 8px 16px, pale green-grey fill with muted text; the active one gets a near-white fill, a 1px border and black text.
- **Round icon controls:** 36-42px circles, white or near-white fill, 1px border.
- **Product buttons:** 28px (small) or 32px tall, radius 6px, 12-14px at weight 500. Default: #f6f8fa fill, 1px #d1d9e0 border, #25292e text, a 1px bottom shadow at 4% opacity; hover lightens to #eff2f5. Primary: #1f883d with a faint dark border, hover #1c8139. Count badges sit inside the button as small pills.
- **Counters / labels:** 18px tall pills, 12px/600, padding 2px 6px, translucent grey fill.
- **Cards and boxes:** product boxes use 1px #d1d9e0 borders with 6px radius (header row rounded top, body rounded bottom), no shadow. Marketing cards use 8-12px radius, flat fills, no shadow; dark cards are deep green with charcoal borders.
- **Tabs:** text items with icon, weight 400; the active one gets a 2px coral bar along its bottom edge.
- **Links:** product blue, no underline at rest; marketing links are black or white with weight ~480.
- **Popovers / menus:** the only real elevation in the system, a 1px ring plus soft wide shadows.

## Motion
- Quick, functional transitions: colour and border changes at 0.2s, either plain ease or a long-tail curve (cubic-bezier(0.16, 1, 0.3, 1)).
- Product controls are faster still: colour/fill at 80ms with cubic-bezier(0.65, 0, 0.35, 1) or (0.33, 1, 0.68, 1).
- Width/background transitions at 0.3s (cubic-bezier(0.4, 0, 0.2, 1)) on progress-style elements; opacity fades around 0.475s.
- The home page runs an auto-playing product walkthrough with visible pause controls, and content fades in as it scrolls into view. Nothing bounces.

## Do / Don't
- Do use one green for the primary action and keep every other colour semantic (blue link, red danger, purple done).
- Do draw structure with 1px hairline borders and flat tinted fills; don't add drop shadows to cards.
- Do keep corners small and consistent: 6px for controls and boxes, 8-12px for marketing cards, full pills only for chips and counters.
- Do set display headlines large but light (about weight 440, line-height 1.1); don't use heavy bold headlines.
- Do keep product text at 14px with 12px metadata, and step weight (400/500/600) rather than size for hierarchy.
- Don't mix the green-tinted marketing greys with the blue-tinted product greys on one page.
- Do give marketing sections generous 64-96px vertical rhythm, but keep product screens dense (40px rows, 8-16px padding).
- Don't animate for show: short colour fades, and a pause button for anything that auto-plays.
