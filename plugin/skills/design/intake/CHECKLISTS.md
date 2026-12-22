# Intake checklists

What R Designer needs to know before building, by kind of project. Used by the `design-scout` agent and by the router when no scout runs.

How to read each list:

- **Must know**: the result changes a lot with the answer and it can't be safely guessed. Ask if missing.
- **Decide**: the user chooses. Ask every Decide item the request or files don't already answer (in rounds of at most 10). An option marked **(default)** is what Claude uses in **just build it** mode only. In **Let me customize**, an unanswered item is asked again once, then becomes a placeholder (see the skill).
- **Real facts**: facts about the real world (names, prices, addresses, people, numbers, quotes). Never invent them, in any mode. Ask, take them from the user's files, or put a visible placeholder such as `[your price]`.
- **Parts**: which guides of the kit to open.

Every question is written as `→ input`: the option the user picks is a value that a part of the kit accepts, shown here after the arrow. Offer only options that map to an input (plus the tool's own "Other"). Word the options in plain language, never as flags; keep the arrow for yourself. If the user types their own answer, map it to the nearest input and say which one you used.

Never ask about something the prompt or the files already answer. Skip a question when an earlier answer makes it pointless (each one says when).

## Catalogues

R Designer has 32 catalogues, about 3,000 choices in all: brand styles, Taste's layouts, palettes, fonts, stories, sections, photos, icons, effects, motion and more. `node "<skill>/pickers/fit.mjs" --list` prints each with its question and size. A question below that names a catalogue in backticks is asked like this:

1. Get the 3 best fits: `node "<skill>/pickers/fit.mjs" <catalogue> --kind <kind or trade> --words "<trade, mood and look words from the answers>" [--media <media>]`. Its first line says how a pick is used; follow that line when building. For `layouts`, first run Taste's `style.mjs <kind> "<brief>" [--media …] --all` and pass the IDs it lists as `--only id,id,…`: Taste refuses any other layout for this kind and image type.
2. Offer those 3 as options, by their plain name and one-line description only (never the ID, the catalogue or the file: the picker is Claude's backend, the user never sees it). Where "none" is a real choice (an effect, a mascot), make one of them "None". Remember the ID behind each option.
3. Only if the user asks to see every option drawn out, open `<skill>/pickers/index.html` in their default browser (tell them to choose their kind of project under "Your project" at the top; it stars the catalogues that matter) (Windows `start "" "<path>"`, macOS `open "<path>"`, Linux `xdg-open "<path>"`; if that fails, give them the path), and wait. They paste a line like `My R Designer picks: palettes=white-navy-tab; fonts=fraunces; icons=gmail,google-drive`. Read every catalogue and ID from it, and skip the questions it already answers.
4. For live previews (effects, backgrounds, motion, moments, icons, diagrams, objects, expressive type), start Taste's local server first: `node "<skill>/guides/taste/scripts/effects.mjs" serve --port 5230` (127.0.0.1 only); the page's "Live preview" links then work. Stop it when the user is done.
5. Look up every chosen ID in `<skill>/pickers/catalogue.json`. A layout ID that Taste's `--all` list doesn't allow: say so and offer the 3 closest allowed ones.


## Behaviour

Asked after the design, for every interactive part (see "The behaviour rounds" in the skill). For each part, ask only what is still open. Options are concrete behaviours, such as "Stays highlighted until pressed again" or "Springs back right away".

**Buttons and toggles**
- What happens when it's pressed? Which other parts change with it (counters, lists, totals)?
- Does it stay on until pressed again (a toggle), or spring back right away?
- Is it ever disabled or hidden, and when? Can it be pressed twice in a row?
- Feedback: nothing / a short animation / a message (toast) / a sound. For how long?
- While working (saving, loading): a spinner, "Saving…", or instant?

**Removing, overwriting, resetting**
- Happens at once with an Undo that names it (recommended) / asks first, for something rare that can't be undone / goes to a trash?
- Can it be brought back later (a trash or history), or is it gone?

**Forms and fields**
- Which fields are required? What does each accept (numbers only, a range, a date, a length)?
- When are mistakes shown: while typing, on leaving the field, or on submit? What does the message say?
- After submitting: clear the form, close it, or keep it open? Where does the new item appear?

**Lists, cards and filters**
- Order: newest, oldest, A–Z, most urgent, or the user can choose?
- What shows when the list is empty (what will be here, and a button to start)? When a filter finds nothing?
- What does tapping an item do: open a panel, a new page, expand in place?
- Many items: scroll, "Show more", or pages? Can items be searched, sorted, dragged?

**Panels, dialogs and menus**
- Open as a side panel, a pop-up in the middle, or a full screen on phones?
- How do they close: a close button, clicking outside, Escape, swiping down?

**Time and state**
- What is saved between visits (in this browser), and what resets?
- Anything that changes by itself (a timer, a countdown, "overdue"): when, and how is it shown?
- Several people or devices: shared, or each separate? (Without a server, data stays in one browser.)

**Phone and keyboard**
- Any swipes or long-presses (always as a shortcut beside a visible button)? Any keyboard shortcuts?
- Where do the main buttons sit on a phone (top, bottom, floating)?

**Sites and pages**
- Navigation: a sticky top bar, a menu button on phones, smooth scrolling to sections?
- External links: same tab or new tab? Contact and booking buttons: open a form, email, phone, WhatsApp, or a booking site (which)?

---

## 1. Website, landing page, product page, portfolio

Part: `taste`. Its start command is `style.mjs <kind> "<brief>" [options]`; the answers below fill it in. Ask in this order; each round's questions depend on the ones before.

### Round 1: the foundation

The look questions here and in Round 2 come after the skill's look and feel rounds; skip any the look brief already answers.

Must know
- **What kind of site is it?** → Taste kind
  - A business or service → `site`
  - A product people buy or use → `product`
  - A place: restaurant, shop, hotel, venue → `place`
  - My work: art, design, photos, writing → `portfolio`
  - Software or an app (its marketing site) → `software`
- **Who is it for?** → the brief and the copywriting guide's reader
- **What must a first-time visitor find or manage in the first minute?** → the first screen and the order of the sections
- **What should a visitor do?** Book, buy, sign up, contact, download, visit → the brief's "desired action" and `--words` `action` (the button text)
- **What is special about it?** Two or three distinctive facts → the brief's "distinctive facts". Real facts only.

Decide
- **Images?** → `--media`
  - My own photos (ask for the files) → `--media photo` + `--image <file>` for each
  - Free photos from the library → ask **Photos** (catalogue `photos`, `--kind <trade>`)
  - Samples of my work → `--media work`
  - Video → `--media film`
  - Screenshots of the product → `--media ui`
  - 3D or product renders → `--media model`
  - Charts or data → `--media data`
  - No pictures, let the type carry it → `--media type`
  - Add **one subject only?** (a single product, building or person) → `--single`
- **Look?** Usually settled by the look brief.
  - Like a named brand, whole → ask **Brand style** (catalogue `brands`); its `DESIGN.md` sets colours, type, radii and components, so skip Round 2's palette, font and lettering questions
  - Parts from references → those parts come from each reference; ask Round 2 only for parts not taken
  - Build the look from parts (default) → ask Round 2
  - Let Taste choose everything → skip Round 2
- **Creative direction?** (catalogue `directions`, `--kind <kind>`) → the direction's idea and test shape the concept
- **A site whose feel to borrow?** (catalogue `sites`) → its palette, type, space and hero, described in words, never copied
  - Or "No reference" (default)
- **Language of the site?** Other languages planned later? → `--words` `lang` (Taste's brief itself stays in English or German) and the language the copywriting guide writes in
  - Hebrew or Arabic → `guides/rtl/GUIDE.md` (Hebrew: `fonts` with `--lang he`; Arabic: the families that guide names); skip heading lettering, text treatments made of capitals, and drawn wordmarks unless the family has the letters

### Round 2: the look

- **Layout?** (catalogue `layouts`, limited to Taste's `--all` list) → `style.mjs <kind> "<brief>" --from <id> --start`
  - Or "Let Taste choose" → Taste's own draw
- **See alternatives first?** → `--count 3 --sheet`: three opening designs side by side, the user picks one (`--from <id>`)
  - Yes, show me 3 / No, just build (default)
- **Colour palette?** Skip when a brand look is chosen. (catalogue `palettes`, `--kind <trade>`) → the page's `--bg --surface --ink --muted --accent --accent-ink`, the button's `--ts-fill`/`--ts-label`, effects and grounds
  - Or "My own brand colours" (ask for them; with no images also Taste's `--light RRGGBB,…`, background first)
- **Font pairing?** Skip when a brand look is chosen, except on a Hebrew page: brand fonts rarely have Hebrew. (catalogue `fonts`; Hebrew: `--lang he`) → its families replace Taste's font draw in `font.css`; skip `--type`
- **Heading lettering?** → `--display`
  - Let Taste choose (default) → `same`
  - Wide / Condensed / Rounded / Geometric / High-contrast / Poster / Stacked → `wide` / `condensed` / `rounded` / `geometric` / `contrast` / `poster` / `stacked`
  - Serif (classic, bookish) → `serif` (Taste uses serif only when asked)
- **Text treatments?** (catalogue `type`) → Taste's treatment from `assets/type/`
  - Or "None, plain text" (default)
- **Expressive headlines?** (catalogue `expressive`) → `assets/expressive/expressive.css`
  - Yes / No (default)
- **A wordmark (logo) from the name?** (catalogue `lettering`) → `type.mjs wordmark --name "<name>" --family "<family>"`
  - Yes, from my heading font / Yes, from a lettering font (show the catalogue) / No, I have a logo (ask for the file) / No logo (default)

### Round 3: the page

- **Page story?** (catalogue `stories`) → the story's beats become `--notes` lines for `story.mjs <kind> <layout id> --notes <file>`
- **Sections?** (catalogue `sections`, `--kind <kind>`) → the chosen section designs replace Taste's section list and its eight-section minimum
  - Taste's full page (default) / A short page (3 to 4 sections) / Let me pick the sections (show the catalogue)
- **Opening section?** (catalogue `heroes`) → the hero file from `assets/layout/`
  - Or "The layout's own opening" (default)
- **How should the page move along the scroll?** (catalogue `architectures`) → `architecture.mjs deal … --architecture <id>`
  - Or "A calm stack of sections" (default) → `--architecture calm`
- **The page's one big piece?** (catalogue `scenes`) → the scene from `assets/scenes/`
  - Or "A drawn object" (catalogue `objects`) / "A 3D piece" (catalogue `three`) / "No big piece" (default)
- **Components?** (catalogue `components`, multi-select) → copied from `assets/ui/`, `assets/parts/` or `assets/components/`
- **Start from an example page?** (catalogue `exemplars`)
  - Or "No, start fresh" (default)

### Round 4: pictures and motion

- **Icons?** (catalogue `icons`, multi-select) → `icons.mjs find <name>`
  - Or "No icons" (default)
- **Diagrams?** (catalogue `diagrams`) → `assets/diagrams/` presets
  - Or "No diagrams" (default)
- **A drawn figure (mascot or poster)?** (catalogue `figures`) → `mascot.mjs --from <id>` or `poster.mjs --figure <id>`
  - Or "None" (default)
- **Background effect?** (catalogue `effects`) → `data-fx="<id>"`
  - Or "None, keep it calm"
- **Textured ground?** (catalogue `grounds`) → `ground.mjs make <id> --palette <palette id>`
  - Or "Plain ground" (default)
- **CSS background on sections?** (catalogue `backgrounds`) → the class from `backgrounds.css`
  - Or "None" (default)
- **Should the top of the page move?** (catalogue `openings`) → the opening file from `assets/openings/`
  - Or "No, a still opening" (default)
- **Creative moments (animations)?** (catalogue `moments`, multi-select)
  - Or "None" (default)
- **How should sections change?** (catalogue `motion`) → `story.mjs --move <id>`
  - Or "Let Taste choose" (default)
- **A signature move?** (catalogue `moves`; also `studied` for moves rebuilt from studied sites)
  - Or "None" (default)
- **An interactive idea or ready piece?** (catalogue `ideas`; ready-made pieces in catalogue `own`)
  - Or "None" (default)

Real facts → `--words` `title`, `brand`, `context`, `menu`, `action` and the page text; anything not given becomes a placeholder
- Name, what it offers, prices or plans, contact details, address, opening hours, team, testimonials, numbers and claims, logos

Parts: `taste`; `styles` if a brand look is chosen; `copywriting` for every text, given the whole brief (kind, reader, action, distinctive facts, real facts, language).

## 2. App, tool, widget, game

Part: `apps` (how it behaves). Claude designs the look, following "Apps and tools" in the skill.

Must know
- **What does it do?** The one job, in the user's words → the app's core screen
- **What goes in and what comes out?** → its controls and results
- **Which 1 to 3 things matter most?** Ask when it does more than one thing → what the first screen shows, and what waits behind "More"
- **What must someone using it for the first time manage without help?** → the opening screen, its empty state, and the tasks for "Try it"

Decide
- **Where will it be used?** → layout
  - Phone and desktop (default) → responsive
  - Mostly phone → phone-first, large touch targets
  - Mostly desktop → wider layout, keyboard shortcuts
- **Look?** Settled by the skill's look and feel rounds (feel, references and parts taken, design language, dials, avoid); then only what the brief leaves open:
  - Like a named brand → catalogue `brands`
  - Pick a palette and fonts → catalogues `palettes` and `fonts` (`--kind` from the app's subject, e.g. `software`, `product`, `service`, `gaming`)
  - Claude's own design with personality (default)
  - Plain and minimal → restrained palette, one font
- **Name?** Suggest one (default) / No name / I'll name it → app title; with a name, offer a wordmark (catalogue `lettering`)
- **Core interaction?** (catalogue `ideas`, `--kind <subject>`; ready-made pieces in `own`; signature moves in `moves`) → how the main control works
  - Or "Claude's own" (default)
- **Components?** (catalogue `components`, multi-select)
- **Icons?** (catalogue `icons`) / **Text treatments?** (catalogue `type`)
- **Fun touches?** A mascot that reacts (catalogue `figures`), animations (catalogue `moments`), a background effect (catalogue `effects`)
  - Or "Just the core" / "A few touches Claude picks" (default)
- **Language?** The user's language (default) → `lang`; Hebrew or Arabic → `guides/rtl/GUIDE.md` (Hebrew: `fonts` with `--lang he`; Arabic: the families that guide names)
- **Remember data between visits?** → `localStorage` or nothing (default: yes when people enter or collect things, as in a list, tracker or notes; no for a calculator or a one-off tool)

Real facts → formulas, rates, rules, prices or data the app computes with. Missing ones become clearly labelled sample values.

## 3. Dashboard

Part: `taste`, kind `dashboard`, `--media data`; `apps` for charts, filters and states.

Must know
- **Where does the data come from?** → data source
  - A file I have (ask for it) → read it
  - An API or database (ask for the details) → fetch code with a sample fallback
  - Sample data for now (default) → labelled sample data
- **Which 3 to 5 numbers or questions matter most?** → the opening of the dashboard; each chart answers one of them, and its title gives the answer
- **Does red mean bad and green mean good for these readers?** Ask only when changes are coloured and the readers may be abroad → colours, always with a sign or arrow
- **Who reads it, and what do they decide with it?** → the brief's "desired action"

Decide
- **Time range?** → default filter (default: last 30 days)
- **Look?** → catalogue `brands`, or catalogues `palettes` and `fonts`, or Taste's dashboard defaults (default)
- **Layout?** (catalogue `layouts`, `--kind dashboard`, limited to Taste's `--all` list) → `style.mjs dashboard "<brief>" --from <id> --start`
- **Components?** (catalogue `components`) / **Diagrams?** (catalogue `diagrams`) / **Icons?** (catalogue `icons`)
- **Interactions?** (catalogue `ideas`, `--kind dashboard`) → filters, drill-downs, comparisons

Real facts → all figures. Without a source, labelled sample data.

## 4. Restyle or redesign something that exists

Must know
- **Which files or page?** → the files to change
- **What must stay?** Content / Structure / Functions / Brand colours (multi-select) → kept unchanged

Decide
- **New look?**
  - Like a named brand → catalogue `brands`
  - New palette and fonts → catalogues `palettes` and `fonts`
  - Let Taste choose (default for websites) → Taste with the existing page's kind
  - Keep the look, just polish → Taste's Finish rules only
- **How far?** Polish / Refresh (default) / Complete rethink → the scope of changes
- **Add or swap?** (each optional, offered when the scope is Refresh or Rethink) text treatments (catalogue `type`), icons (catalogue `icons`), components (catalogue `components`), a background effect (catalogue `effects`), a ground (catalogue `grounds`), section motion (catalogue `motion`)

Real facts → keep all existing content unless the user asks to rewrite it.

## 5. Review or audit

Part: `ui-review` (its only input is the files), `checks/check.mjs` on a page that opens locally, plus `taste` for visual critique; `apps` for an app, `rtl` for Hebrew or Arabic.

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
- **Who reads it?** → the reader
- **What should the reader do next?** → the action the text leads to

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
- **Look?** As in the image (default) / Like a named brand (catalogue `brands`) / New palette and fonts (catalogues `palettes`, `fonts`)
- **Icons?** Match the screenshot's (catalogue `icons`) / Keep placeholders (default)
