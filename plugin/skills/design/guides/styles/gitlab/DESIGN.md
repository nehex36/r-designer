---
name: GitLab style notes
description: A confident, near-black "engineering console" look on the home page, with warm off-white pricing and content pages, tight bold headlines, a single violet accent and small 4px corners.
observed_from: https://about.gitlab.com/ , https://about.gitlab.com/pricing/
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by GitLab. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# GitLab: style notes

## Tokens

```yaml
color:
  background: "#FCFBFC"        # light pages (near-white with a faint violet cast)
  background-dark: "#18171D"   # home hero and dark bands (ink black, slightly purple)
  surface: "#F2F1F5"           # cards and panels on light pages
  surface-dark: "#28272D"      # cards on dark bands
  surface-dark-raised: "#35333B"
  text: "#18171D"
  text-on-dark: "#FCFBFC"
  text-muted: "#74717A"
  text-muted-on-dark: "#A2A1A6"
  border: "#D1D0D3"
  border-dark: "#45424D"
  accent: "#7759C2"            # violet: eyebrow labels, highlighted words, links
  accent-light: "#A989F5"      # violet for use on dark
  accent-tint: "#F6F3FE"       # pale lavender chip / secondary button fill
  neutral-chip: "#E8E7EB"
  overlay-on-dark: "rgba(255,255,255,0.15)"   # translucent glass tiles on dark
  brand-gradient: "linear-gradient(90deg, #6B3F36, #3F3470)"   # approximate: muted warm brown-orange to deep violet, primary hero CTA fill
  announcement-gradient: "orange -> magenta -> purple, thin top strip"
font:
  heading: "GitLab Sans (custom geometric-grotesque sans) -> free substitute: Inter or 'Plus Jakarta Sans'"
  body: "GitLab Sans -> free substitute: Inter"
  mono: "GitLab Mono -> free substitute: JetBrains Mono or 'IBM Plex Mono'"
type-scale-px: [12, 14, 16, 18, 22, 24, 32, 40, 48, 64, 69]
weights: [400, 580, 660, 700]   # variable font, odd in-between weights; use 500/600/700 with a static font
line-height: { body: 1.5, heading: 1.05 }
radius-px: { small: 4, medium: 8, large: 8, pill: 9999 }
spacing-px: [4, 8, 11, 16, 24, 32, 48, 64]
max-content-width-px: 1200   # content blocks measured ~1009 at a 1024 viewport; wide sections go to roughly 1200
shadow: { card: "none (flat; separation by fill and 1px borders)", popover: "0 20px 30px -15px #D1D0D3" }
```

## Feel
Serious, technical and a little cinematic. The home page opens on a very dark, softly textured field with oversized white headlines set tight, and the rest of the site relaxes into calm off-white pages with flat grey panels. Colour is rationed: ink, paper and one violet, with a warm orange-to-purple glow reserved for the main call to action and the announcement strip.

## Colour use
- Home hero and feature bands: ink #18171D background, near-white text, translucent white tiles (10-15% white) with a 1px dark-grey border (#45424D) for cards and link rows.
- Content and pricing pages: #FCFBFC base alternating with #F2F1F5 panels; text is ink almost everywhere (about 80% of text), with violet and muted grey for secondary information.
- Violet #7759C2 (lighter #A989F5 on dark) marks small uppercase category labels, emphasised words, plan names and inline links. It is never used as a large fill.
- Pale lavender #F6F3FE fills secondary buttons and product chips.
- The orange/magenta/purple gradient appears only on the top announcement strip and the hero's primary CTA block, which is darkened so it reads as a glow rather than a bright button.
- Dark and light modes are page-level choices (sections), not a user toggle.

## Type
Headlines are bold (about 660 weight), very tight: h1 about 64-69px with line-height just above 1.0 and letter-spacing around -3% (-2px at 69px, -1.9px at 64px); h2 about 40-48px with -2% tracking; h3 about 32px at weight 580 with -2% tracking and 36px line height. Body is 16px/24px regular; supporting UI text is 14px and button labels 18px. Small eyebrow labels above cards are tiny (about 12px), uppercase, monospace or tracked, in violet or grey. Headlines are sentence case. Line length for paragraphs stays around 60-70 characters.

## Layout
Centred container, roughly 1200px at most, with generous vertical rhythm (sections separated by 64-96px). First screen on the home page: a thin gradient announcement strip, a slim light navigation bar (logo mark centred on mobile, hamburger at right, small dark "get free trial" button at left), then a left-aligned huge headline with a one-line subhead, a wide full-width CTA bar, and stacked dark link cards that begin beneath. Pricing uses a row of plan columns on light grey panels with large plan names. Collapses to a single stacked column on narrow screens with a hamburger menu.

## Components
- Primary CTA: wide, flat, 24px padding, 18px weight ~580 label, 1px translucent white border, arrow at the right edge, warm-to-violet dark gradient fill, square corners in the hero.
- Standard buttons: 4px radius, 11px 16px padding, 18px bold label; secondary style is lavender #F6F3FE fill with ink text and no border; dark compact button (ink fill, white text) in the nav.
- Pills: fully rounded (9999px) tags and toggles on pricing.
- Cards: flat, 4px or 8px radius (top-only 8px on tab-like headers), fill #F2F1F5 on light or 10-15% white on dark, a 1px border, no shadow; an eyebrow label, then a bold 18-24px title.
- Navigation: light bar, ink text, dropdown mega-menu; links 16px regular.
- Code and numbers: monospace used for labels and snippets, small.
- Popovers carry the only observed shadow: a long soft offset downward shadow in light grey.

## Motion
Subtle: background-colour transitions on buttons and links (0.18s ease-out, 0.3s ease-in-out), nothing bouncy. Dark hero has a soft textured/glow backdrop.

## Do / Don't
- Do pair near-black and near-white with a single violet accent; keep colour sparse.
- Do set headlines bold, tight and large, with negative letter-spacing.
- Do keep corners small (4px, occasionally 8px); use pills only for tags.
- Do separate surfaces with fills and 1px borders rather than shadows.
- Do reserve the orange-to-purple gradient for the hero CTA and announcement strip.
- Don't use large violet fills or additional bright hues.
- Don't use heavy drop shadows, glossy gradients on cards, or fully rounded cards.
- Don't centre long paragraphs; keep text left-aligned with sentence-case headings.
