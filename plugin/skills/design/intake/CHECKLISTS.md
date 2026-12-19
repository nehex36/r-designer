# Intake checklists

What R Designer needs to know before building, by kind of project. Used by the `design-scout` agent and by the router when no scout runs.

How to read each list:

- **Must know**: the result changes a lot with the answer and it can't be safely guessed. Ask if missing.
- **Decide**: has a sensible default. Ask only when the request or files give no hint and the choice clearly changes the result; otherwise use the default and say so in one line.
- **Real facts**: facts about the real world (names, prices, addresses, people, numbers, quotes). Never invent them. Ask, take them from the user's files, or put a visible placeholder such as `[your price]`.
- **Parts**: which guides of the kit to open.

Every question is written as `→ input`: the option the user picks is a value that a part of the kit accepts, shown here after the arrow. Offer only options that map to an input (plus the tool's own "Other"). Word the options in plain language, never as flags; keep the arrow for yourself. If the user types their own answer, map it to the nearest input and say which one you used.

Never ask about something the prompt or the files already answer.

---

## 1. Website, landing page, product page, portfolio

Part: `taste`. Its start command is `style.mjs <kind> "<brief>" [options]`; the answers below fill it in.

Must know
- **What kind of site is it?** → Taste kind
  - A business or service → `site`
  - A product people buy or use → `product`
  - A place: restaurant, shop, hotel, venue → `place`
  - My work: art, design, photos, writing → `portfolio`
  - Software or an app (its marketing site) → `software`
- **What should a visitor do?** Book, buy, sign up, contact, download, visit → the brief's "desired action" and `--words` `action` (the button text)
- **What is special about it?** Two or three distinctive facts → the brief's "distinctive facts". Real facts only.

Decide
- **Images?** → `--media`
  - My own photos (ask for the files) → `--media photo` + `--image <file>` for each
  - Samples of my work → `--media work`
  - Video → `--media film`
  - Screenshots of the product → `--media ui`
  - 3D or product renders → `--media model`
  - Charts or data → `--media data`
  - No pictures, let the type carry it → `--media type`
  - Free stock photos from Taste's library (default) → no `--media`
  - Add **one subject only?** (a single product, building or person) → `--single`
- **Look?** → `styles` or Taste's own picks
  - Like a named brand (offer 3 fitting names from `guides/styles/index.md`) → that brand's `DESIGN.md` sets colours, type, radii and components and overrides Taste's picks
  - Let Taste choose (default) → Taste's own style draw
- **Colours?** Ask only when there are no images and no brand look. → `--light RRGGBB,RRGGBB,…` (2 to 6 colours, background first)
  - My brand colours (ask for them) → those hex values
  - Warm / Cool / Dark / Bright → pick 2 to 4 fitting hex values and show them
  - Let Taste choose (default) → no `--light`
- **Heading lettering?** → `--display`
  - Let Taste choose (default) → `same`
  - Wide / Condensed / Rounded / Geometric / High-contrast / Poster / Stacked → `wide` / `condensed` / `rounded` / `geometric` / `contrast` / `poster` / `stacked`
  - Serif (classic, bookish) → `serif`. Taste uses serif only when asked, so it's offered here.
- **See alternatives first?** → `--count 3 --sheet`: three opening designs side by side, the user picks one (`--from <id>`)
  - Yes, show me 3 → `--count 3 --sheet`
  - No, just build (default) → first viable draw
- **Sections?** → replaces Taste's section list
  - Taste's full page (default, about 8 sections) → Taste's `sequence.txt`
  - A short page (3 to 4 sections: opening, offer, proof, contact) → say so in the brief and trim the sequence
  - Let me list them → the user's list is the sequence
- **Language of the site?** → `--words` `lang` (Taste's brief itself stays in English or German) and the copywriting guide's "match the reader's language"

Real facts → `--words` `title`, `brand`, `context`, `menu`, `action`; anything not given becomes a placeholder
- Name, what it offers, prices or plans, contact details, address, opening hours, team, testimonials, numbers and claims, logos

Parts: `taste`; `styles` if a brand look is chosen; `copywriting` when the user wants help with the text.

## 2. App, tool, widget, game

Part: none by default. Claude designs it, following "Apps and tools" in the skill.

Must know
- **What does it do?** The one job, in the user's words → the app's core screen
- **What goes in and what comes out?** → its controls and results

Decide
- **Where will it be used?** → layout
  - Phone and desktop (default) → responsive
  - Mostly phone → phone-first, large touch targets
  - Mostly desktop → wider layout, keyboard shortcuts
- **Look?**
  - Like a named brand (offer 3 fitting names from `guides/styles/index.md`) → that brand's `DESIGN.md`
  - Claude's own design with personality (default) → no style file
  - Plain and minimal → no style file; restrained palette, one font
- **Extras?**
  - Just the core → no extras
  - A few fun, useful touches (default) → presets, random button, summary, shortcuts that serve the core job
  - Let me list them → the user's list
- **Remember data between visits?** → `localStorage` or nothing (default: no)
- **Name?** → app title
  - Suggest one (default) → Claude names it
  - No name, just the tool → no title
  - I'll name it → the user's name

Real facts → formulas, rates, rules, prices or data the app computes with. Missing ones become clearly labelled sample values.

## 3. Dashboard

Part: `taste`, kind `dashboard`, `--media data`.

Must know
- **Where does the data come from?** → data source
  - A file I have (ask for it) → read it
  - An API or database (ask for the details) → fetch code with a sample fallback
  - Sample data for now (default) → labelled sample data
- **Which 3 to 5 numbers or questions matter most?** → the opening of the dashboard
- **Who reads it, and what do they decide with it?** → the brief's "desired action"

Decide
- **Time range?** → default filter (default: last 30 days)
- **Look?** → `styles` brand file, or Taste's dashboard defaults (default)

Real facts → all figures. Without a source, labelled sample data.

## 4. Restyle or redesign something that exists

Must know
- **Which files or page?** → the files to change
- **What must stay?** Content / Structure / Functions / Brand colours (multi-select) → kept unchanged

Decide
- **New look?**
  - Like a named brand (offer 3 fitting names) → that brand's `DESIGN.md`
  - Let Taste choose (default for websites) → Taste with the existing page's kind
  - Keep the look, just polish → no new style; Taste's Finish rules only
- **How far?** Polish / Refresh (default) / Complete rethink → the scope of changes

Real facts → keep all existing content unless the user asks to rewrite it.

## 5. Review or audit

Part: `ui-review` (its only input is the files), plus `taste` for visual critique.

Must know
- **Which files or page?** → the file pattern passed to `ui-review`

Decide
- **Focus?** → which guides run
  - Everything (default) → `ui-review` + Taste critique
  - Accessibility and UX → `ui-review` only
  - How it looks → Taste critique only
- **Then?** Report only (default, then offer fixes) / Report and fix → whether files are edited

## 6. Interface text only

Part: `copywriting` (ordinary language, the reader's language; it has no tone setting).

Must know
- **Where does the text go and what is it about?** → the copy brief

Decide
- **Language?** → the language the copy is written in (default: the user's language)

Real facts → product facts, prices, legal text: never invent.

## 7. Screenshot or mockup to code

Part: `image-to-code`.

Must know
- **The image** (ask for one if none was given) → the reference

Decide
- **How close?** As close as possible (default) / Inspired by it → fidelity
- **Code?** → output format
  - Plain HTML and CSS (default, or whatever the project already uses)
  - React / Vue / Svelte → that framework
- **Text and images?** Placeholders (default) / Mine (ask for them) / Keep the screenshot's → content
- **Look?** As in the image (default) / Like a named brand → that brand's `DESIGN.md`
