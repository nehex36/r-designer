# Intake checklists

What R Designer needs to know before building, by kind of project. Used by the `design-scout` agent and by the router when no scout runs.

How to read each list:

- **Must know**: the result changes a lot with the answer and it can't be safely guessed. Ask if missing.
- **Decide**: has a sensible default. Ask only when the request or files give no hint and the choice clearly changes the result; otherwise use the default and say so in one line.
- **Real facts**: facts about the real world (names, prices, addresses, people, numbers, quotes). Never invent them. Ask, take them from the user's files, or put a visible placeholder such as `[your price]`.
- **Parts**: which guides of the kit to open.

Never ask about something the prompt or the files already answer.

---

## 1. Website, landing page, product page, portfolio

Must know
- What it is for: sell, sign up, book, show work, inform
- Who it is for
- The main action a visitor should take (buy, book, contact, download…) and where that button leads

Decide
- Sections (default: Taste's structure for this kind, trimmed to what the content supports)
- Look: a named brand style, a mood (calm, bold, playful, luxury, technical), or "surprise me" (default: Taste picks)
- Light or dark (default: what fits the mood)
- Images: real photos the user has, Taste's free photo library, illustrations, or none (default: photo library)
- Language and tone of voice
- One page or several (default: one)

Real facts
- Name, what it offers, prices or plans, contact details, address, opening hours, team, testimonials, numbers and claims, logos

Parts: `taste`; `styles` if a brand look is named or chosen; `copywriting` for the text.

## 2. App, tool, widget, game

Must know
- The one job it does
- What goes in and what comes out (inputs, results)

Decide
- Phone, desktop or both (default: works on both)
- Look: a named style, a mood, or "surprise me" (default: Claude's own design with personality)
- Extras: just the core, or fun and useful touches (presets, random button, history, sharing) (default: a few touches that serve the core job)
- Save data between visits or not (default: no)
- Name and tagline (default: Claude suggests one)

Real facts
- Formulas, rates, rules, prices, nutrition or other data the app computes with. If the user gave none, use clearly labelled sample values.

Parts: no guide by default; `styles` if a look is named or chosen. Never wrap the app in a marketing website.

## 3. Dashboard

Must know
- Where the data comes from (a file, an API, sample data)
- The 3 to 5 numbers or questions that matter most
- Who reads it and what they decide with it

Decide
- Time range and filters (default: last 30 days, one filter per main dimension)
- Chart types (default: Taste's dashboard rules)
- Look (default: calm, neutral, data first)

Real facts
- All figures. With no data source, generate clearly labelled sample data.

Parts: `taste` (its `dashboard` kind); `styles` if a look is named.

## 4. Restyle or redesign something that exists

Must know
- Which files or page
- What must stay (content, structure, functions, brand colours)

Decide
- New look: a named style, a mood, or "surprise me"
- How far to go: polish, refresh or complete rethink (default: refresh)

Real facts
- Keep all existing content as it is unless the user asks to rewrite it.

Parts: `taste` for sites; `styles` if a look is named; `copywriting` only if text should change.

## 5. Review or audit

Must know
- Which files or page

Decide
- Focus: accessibility, UX, visual quality, all (default: all)
- Report only, or report and fix (default: report, then offer to fix)

Parts: `ui-review`; `taste` for a visual critique.

## 6. Interface text only

Must know
- Where the text goes (page, form, error messages, buttons) and what it is about

Decide
- Tone (default: plain and friendly)
- Language

Real facts
- Product facts, prices, legal text: never invent.

Parts: `copywriting`.

## 7. Screenshot or mockup to code

Must know
- The image (ask for one if none was given)

Decide
- Exact copy or "inspired by" (default: as close as possible)
- Plain HTML/CSS or a framework (default: plain HTML/CSS, or whatever the project already uses)
- Replace the screenshot's text and images with the user's own or keep placeholders (default: placeholders)

Parts: `image-to-code`; `styles` if a look is named.
