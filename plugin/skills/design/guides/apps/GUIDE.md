# Apps and tools

How an app, tool, widget, game or dashboard should behave. The look comes from the user's answers; this guide decides which control to use, what happens when it is pressed, and what every screen must handle. The user's answers beat it.

Read it once before building, together with [screens.md](screens.md): what goes on a screen and where, colour, bars, messages, words, and a list for reviewing an app that exists. Then open [touch-and-motion.md](touch-and-motion.md) only when the app has a drag, a swipe, a sheet, a panel that slides, or a control that animates. Hebrew or Arabic: also `../rtl/GUIDE.md`.

## 1. Before the first line of code

Write these down for yourself, in a few lines:

1. **The one job**, in a sentence, and the 1 to 3 features that serve it. These get the space; everything else goes behind "More" or is left out.
2. **First minute.** What someone who has never seen it can do without reading anything. The app opens on that: no welcome tour, sign-up wall, pop-up or permission request.
3. **Where things live.** Every screen answers: where am I (a title that names the place), what is here, where can I go, how do I get out.
4. **What can go wrong** for each action, and the way back from it.

## 2. Which control

| The user needs to | Use | Not |
|---|---|---|
| Turn one thing on or off | A checkbox; a switch in a settings-style row | Two buttons |
| Pick one of 2 to 5 | Radio buttons, or a segmented control when the choice changes the view beside it (5 segments at most on a phone, 7 on a wide screen) | A dropdown that hides the options |
| Pick one of more than 5 | `<select>` | A long row of radio buttons |
| Pick from a very long list | A list with search | A dropdown of 100 items |
| Pick several | Checkboxes, or chips that show a tick when on | A multi-select `<select>` |
| Run one of several commands | A menu button with 3 or more items; the main command stays visible outside it | A `<select>`, which is for values |
| Move between the app's main places | Tab bar at the bottom on a phone (5 at most, always visible, never disabled); a sidebar on a wide screen (2 levels at most) | A menu button that hides them all; a catch-all "Home" |
| Set an exact known date | A typed date field | A calendar to page through |
| Browse dates or set a range | A calendar | Two text fields |
| Set a value by feel over a wide range | A slider with a number field beside it | A slider alone |
| Nudge a small number | A stepper beside the value | A slider |
| See a level inside a range | A meter with its value and end labels | A progress bar, which means "a task is running" |
| Do a short side task | A dialog, or a sheet from the bottom on a phone | A new page |
| Do a long or many-step task | A full page | A dialog |
| Adjust something while watching the result | A side panel that doesn't block the page | A dialog that covers it |
| Set a few things about one item | A popover beside it; a sheet on a phone. One open at a time | A dialog |
| Choose what to do after pressing a button (delete, save as draft, keep editing) | A small menu or sheet from that button | An "Are you sure?" dialog |
| Reach extra actions on an item | A visible "More" button; right-click or long-press as a shortcut to the same menu | Actions that exist only on hover, right-click or swipe |
| See rare options | One "Advanced" section that opens in place | Everything on screen at once |

Use the browser's own `<button>`, `<input>`, `<select>`, `<dialog>`, `<details>` and `popover` first: keyboard, focus and screen readers then work. A styled `<div>` needs all of that rebuilt.

## 3. What every action does

- **Answer at once.** The control changes the moment it is pressed, before any result. Then the result shows where the user is looking, and stays readable if they missed the animation.
- **Undo first, ask rarely.** Anything that can be undone happens immediately, deleting too, with an Undo that names it ("Undo delete"). Ask first only for something uncommon that truly can't be undone. Asking every time teaches people to press OK without reading.
- **Undo works like this:** many steps back, not one; Ctrl/Cmd+Z and Shift+Ctrl/Cmd+Z in an app where people make or edit things; the restored item is scrolled into view and marked for a moment. The Undo message stays at least 10 seconds, pauses while pointed at or focused, and is not the only way back when the loss would hurt: for anything that took more than a minute to enter or was collected over time, keep a trash or history.
- **A question before an action** has a title that says what will happen ("Delete 12 plants for good?"), one short line only if it adds something, and buttons that are verbs ("Delete plants", "Cancel"), never Yes/No/OK. Title and buttons make sense read alone. Cancel and Escape do nothing. The destructive button is never what Enter presses. Three buttons at most.
- **Don't celebrate everything.** A small change on the item itself is enough. Save a message for something important or something that happened out of sight.
- **Unavailable actions** stay in place, dimmed, and say why when tried. Never move or hide a control people have learned.
- **Working.** Under a second: nothing, or the pressed state. Longer: progress in the same place, a real bar when the amount is known, words that say what is happening ("Resizing 4 of 12 photos…"), and Cancel for long work. Never switch from a spinner to a bar halfway.
- **Never use** `alert()`, `confirm()` or `prompt()`.

## 4. Dialogs, sheets and popovers

- One at a time, never stacked. Each has a title and a visible way out.
- Dim the page behind only when it is blocked. A popover or side panel doesn't dim.
- Escape and a press outside close it, unless a decision is needed. If something was typed, keep it or ask; only Cancel throws it away, and only then ask.
- It opens from the control that called it and closes back to it. Focus goes in, stays in, and returns to that control.

## 5. Sizes, space and reading

- **Touch targets: 44×44 CSS px**; 28×28 is the floor for a minor control, and only with clear space around it. Make the pressable area larger than the drawing (padding or a `::before`), not the drawing larger. Leave about 12px around controls with a shape and 24px around bare icons.
- **Text on phones:** main text about 17px, nothing under 11px, inputs at least 16px (iPhones zoom the page otherwise). Dense desktop tools: 13px or more, nothing under 10px. No thin or light weights for small text.
- **Text at 200%** still works: rows stack, labels wrap, fewer columns, nothing cut that can't be opened in full. Use `rem`, `min-height` rather than `height`, and `flex-wrap`.
- **One main button per view**, in the accent colour, at most two prominent ones. An action repeated on every row (Watered, Done) is not one of them: give it a quieter style, such as a light tint or an outline, the same on every row. On a phone, main actions sit in the lower half, clear of the browser's bar (`env(safe-area-inset-bottom)`, `dvh` rather than `vh`).
- **A control sits beside what it changes,** in the same order and direction. If it needs a label to explain what it affects, move it.
- **Show that there is more:** let the next card or row peek past the edge.
- Foldables and tablets: same features at every size; keep controls off the middle of a wide screen.

## 6. Everyone can use it

- Colour is never the only sign. Add a word, icon or shape to every status and never let red against green carry the meaning. Red for "down" is not universal: some markets show gains in red, so ask when it matters.
- Contrast: 4.5:1 for text, 3:1 for large text and for the edges of controls, checked in light **and** dark.
- Keyboard: everything works without a mouse. Tab goes from group to group, arrow keys move inside a tab bar, menu, grid or radio group. After an item is deleted, focus moves to its neighbour. Leave the browser's own shortcuts alone.
- Hover, swipe, long-press and drag are shortcuts. There is always a visible button for the same thing.
- Support the user's own settings:

```css
@media (prefers-contrast: more) { :root { --line: currentColor; --muted: var(--ink); } }
@media (prefers-reduced-transparency: reduce) { .glass { background: var(--surface); backdrop-filter: none; } }
@media (forced-colors: active) { .chip[aria-pressed="true"] { outline: 2px solid Highlight; } }
```

- **Glass and blur** only on bars and controls that float over content, never on content, never glass on glass.
- **Dark theme** follows the system (`color-scheme: light dark`, `prefers-color-scheme`). It isn't the light one inverted: raised surfaces get lighter because shadows don't show, accents get lighter, and large white pictures are dimmed a little.
- **Sound** is off until asked for.

## 7. The states of every screen

Build and look at each: **nothing yet** (what will be here, and a button that starts it), **one**, **a lot** (500 rows, or a number that fits), **very long text** (decide per field: wrap or cut, with the full text reachable), **no results** (repeat what was searched, offer to clear it), **working**, **failed** (what happened, what to do, everything typed still there), **offline** if it needs a network.

Keep sample data in one place, realistic, with a gap and an odd value in it.

**Coming back.** If anything is saved, return people to where they were: the same tab, filters and scroll position.

## 8. Forms and search

- Ask for little. Fill in what is known, prefer choosing to typing, size a field to its answer.
- Labels stay visible above the field. Rules such as password length are written before the mistake, not after.
- Check a field when the user leaves it, never while they are still typing their first try. Fix what is obvious (spaces in a card number) instead of refusing it. On submit, go to the first problem.
- One full-name field; accept accents, hyphens, spaces, and one-letter or very long names. Don't ask for gender unless it's needed; then let people describe it or skip it.
- `inputmode`, `autocomplete` and `enterkeyhint` set the right phone keyboard. The field in use stays above that keyboard.
- **Search:** one place, a magnifier, a placeholder that says what it searches ("Search 48 plants"), a clear button, results as you type. Recent searches can be removed one by one and all at once.

## 9. Asking, signing in, settings

- **Permission** (notifications, location, camera): only when the user presses the thing that needs it, after one line that says why, with a button called "Continue". The app still works after a no; location can always be typed.
- **Sign-in** only if the app can't work without it, and as late as possible: after the user has something worth keeping.
- **Collect** only what the job needs. Never put keys, tokens or passwords in the page or in `localStorage`.
- **Settings:** few, with good defaults. Sorting and filters stay on the screen they change.
- **Hints:** at most one at a time, beside the thing, one or two sentences, gone once the feature has been used. Never a hint for an error, an advert or something that takes more than three steps. Tooltips under about 75 characters, without repeating the button's name.

## 10. Charts and dashboards

- Each chart answers one question, and its title gives the answer with a number ("Orders up 12% since May"). No question: use a number, a list or a table.
- Bars start at zero. A line may start higher. About 4 gridlines at round values. Horizontal bars for a ranking.
- The same data keeps the same colour and chart type everywhere.
- Values can be read without hovering. The whole height of the plot reacts, not just the dot; arrow keys move between points.
- Next to it, in text for screen readers: what it shows, the range, the total or the change. Point labels give the date, then the value.
- A tiny chart in a card has no grid and no labels, and opens to a larger one of the same shape.

## 11. Games

- Playing is the biggest button and is a press or two away. Teach by playing, one of about three core moves at a time; it can be skipped and played again.
- Controls stay the same size and hold to the sides of the screen; the scene scales, not the buttons.
- Things that can be pressed look different from things that only show a score. Buttons have normal, pressed and disabled looks.
- Captions for sound that matters, a left-hand layout if there are on-screen controls, and never colour alone.

## 12. AI features

- Say what is made by AI. It can be edited, retried and undone, and anything important is confirmed by the user first.
- Design the wrong answer first: it's easy to correct, and correcting it changes something at once. Offer a few clearly different options.
- Say how sure it is in words or ranges, not "87%". Ask when unsure. Say what is sent, and where.

## 13. Words

- Sentence case everywhere (see "Rules for every guide" in the skill). One word per thing: if it is "Delete" here it isn't "Remove" there.
- Buttons are verbs with an object. "Select" or "choose", not "click", when it may be a touch screen. A setting's label says what is true when it's on.
- An error says what happened and what to do. No codes, blame, "oops", "please" or exclamation marks.
- Tone follows the moment: light in an empty state, plain in an error.
- People in samples have varied names; "they" for someone unknown; no "crazy", "insane", "simply" or "just".

## 14. Finish

```sh
node "<skill folder>/checks/check.mjs" <page>.html --kind app
```

It opens the page at phone and desktop size, tabs through it, and tries dark mode, reduced motion and larger text. Fix every `FIX`. Look at every `REVIEW` and fix it or say why it stays. The check opens the page with nothing saved, so a list app shows it only the empty screen. Check the full one too: make a temporary copy, `<page>-full.html`, with `<script>localStorage.setItem("<key>", '<sample data>')</script>` first in its `<head>`, run the same command on it, correct the real page, and delete the copy.

**Fonts:** link them from Google Fonts with a close system fallback. If the app must work offline, embed the font files in the page instead.

It can't judge the rest, so do these by hand, on the finished page:

1. Do the one job as a first-time visitor, on phone size, without the mouse.
2. Delete something, then get it back.
3. See the page with nothing in it, with one item, with many, and with a very long name.
4. Reload in the middle of something: saved things are all there, and a half-filled form is still filled, or was too short to matter.
5. Press the main button twice, fast: it happens once, and the second press doesn't land on whatever appeared in its place.
