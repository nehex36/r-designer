---
name: Threads style notes
description: A quiet, near-monochrome social feed - white canvas, black type, hairline-free soft grey tiles, one narrow centred column and a thin icon rail, with a single blue reserved for links and brand-neutral actions.
observed_from: https://www.threads.com ; https://www.threads.com/@zuck
observed_on: 2026-12-19
author: R Designer (independent observation of the public website)
license: MIT
note: Independent description of a public website's visual style. Not affiliated with or endorsed by Threads or Meta. Describes look and feel only; brand names, logos and fonts are not included or licensed.
---

# Threads: style notes

## Tokens

```yaml
color:
  background: "#FFFFFF"        # logged-out page canvas
  surface: "#FAFAFA"           # avatar placeholders, feed card tint
  surface-tile: "rgba(0,0,0,0.035)"  # icon-rail buttons, hover tiles
  surface-strong: "#EFEFEF"    # skeletons, dividers fills
  text: "#000000"              # body and headings
  text-secondary: "#424242"    # post meta, secondary lines (about 100 elements)
  text-muted: "#999999"        # timestamps, counts, placeholders
  border: "rgba(0,0,0,0.15)"   # 1px pills and cards
  border-avatar: "#D5D5D5"     # avatar rings
  link: "#385898"              # muted navy link / mention colour
  accent: "#0095F6"            # bright blue, used sparingly (verified badge, small highlights)
  accent-hover: "#1877F2"      # focus ring blue
  button-primary-bg: "#000000" # login button, white text
  overlay: "rgba(40,40,40,0.5)"  # scrim behind the login prompt
font:
  heading: "system UI stack (system-ui, -apple-system, Roboto, Helvetica) -> free substitute: Inter or the system sans"
  body: "same system UI stack -> free substitute: Inter or the system sans"
  mono: "none observed"
type-scale-px: [12, 13, 15, 16, 20, 24, 32]
weights: [400, 600, 700]
line-height: { body: 1.4 (21px at 15px), heading: 1.25 }
radius-px: { small: 8, medium: 10, large: 18, pill: 999 }
spacing-px: [4, 6, 8, 12, 16, 20, 24, 70]
max-content-width-px: 640   # feed column; profile header about 640 wide
shadow: { card: "0 0 12px rgba(0,0,0,0.04)", popover: "0 0 0 2px #fff, 0 0 0 4px #1877F2 (focus ring)" }
```

## Feel
Calm and text-first. Almost everything is black on white at a single 15px size, with weight and grey value doing the hierarchy work instead of size or colour. Controls are soft grey rounded squares and full pills rather than heavy outlines, so the page reads as a plain conversation stream. Colour is nearly absent, which makes avatars and shared images the only visual noise.

## Colour use
Black text covers over 500 of the visible elements; mid-dark grey (#424242) is the second voice for meta text, and light grey (#999) for counts and times. Links and tags use a dull navy (#385898); the bright blue (#0095F6) appears only on a handful of small marks. The one strong filled control is the black "Log in" button with white text. Backgrounds are white, with #FAFAFA and a 3.5% black wash for tiles. A grey 50% scrim dims the feed behind the sign-in prompt. Only a light theme was seen.

## Type
One sans family everywhere. Body, usernames, post text and nav labels are 15px/21px at regular weight. Names and page titles go to 600 at 20px; a profile name is 24px bold, and a rare display line reaches 32px. Small meta (time, counts) is 12-13px. No uppercase, no tracking, normal letter-spacing. Line length is capped by the 640px column.

## Layout
A slim fixed icon rail (about 68px wide, white) sits at the left with stacked 37x34 rounded tiles for home, search, create, messages, notifications and profile; a menu icon is anchored at the bottom. The centre is one feed column about 640px wide with a 20px side gutter, wrapped in a rounded 24px-corner white container on a faintly grey page. A sticky header row (72px) holds the back arrow, title and a black Log in button at the right. Posts stack in a single list separated by hairlines; each post has a 36-50px round avatar at the left and content at the right. Mobile collapses the rail into a bottom bar.

## Components
- Primary button: black fill, white text, 15px/600, 34px tall, 16px horizontal padding, 10px radius.
- Icon tiles: 37x34, 10px radius, 3.5% black background; the avatar-type tile is fully round (34px).
- Topic chips: white, 1px border at 15% black, 45px radius (pill), 6px 12px padding, navy text.
- Avatars: circles of 36-84px with a 1px #D5D5D5 ring or #FAFAFA placeholder.
- Post action row: outline line icons with grey counts (like, reply, repost, share) at 12-13px.
- Links: navy, no underline until needed; verified mark in bright blue.
- Login modal: centred rounded card (18px radius) on a dark translucent scrim with a large bold headline.
- Cards: rounded 18-24px outer containers with a very faint 12px blur shadow.

## Motion
Short and small: 0.1-0.2s transforms (press scale on icons), 0.3s border-radius and padding changes, 0.5s width for progress or skeleton bars. No large page transitions.

## Do / Don't
- Do keep the page white with black text and use grey steps (#424242, #999) for hierarchy.
- Do use 15px as the default text size and reach for weight 600 before a bigger size.
- Do give controls generous radii: 10px tiles, 18-24px containers, full pills for tags.
- Do keep a single narrow centred column around 640px with a thin left icon rail.
- Don't introduce gradients, heavy shadows or saturated colour fills; the only solid dark control is the black button.
- Don't use the bright blue for large areas; links are the muted navy.
- Don't use uppercase labels, letter-spacing or decorative fonts.
- Don't draw hard dividers thicker than 1px or darker than 15% black.
