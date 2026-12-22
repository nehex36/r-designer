# How a screen is put together

For every app, tool and dashboard, new or existing. [GUIDE.md](GUIDE.md) says which control to use and what it does; this file says what goes on a screen, where, how loud, and in which words. Read it before laying out, and use the list at the end to review an app that already exists. The user's answers and an established look beat it.

## 1. Decide what the screen is for

- **List before layout.** Write down everything the app does. Cut what doesn't serve the one job, rename what isn't clear, group what belongs together. Only then draw.
- **Five questions every screen answers at a glance:** where am I, what matters here, what can I do, where can I go next, how do I get out.
- **The title names the place,** in a word or two (about 15 letters), never the app or a slogan. A way back names where it leads ("Orders"), not just "Back".
- **Places are nouns, actions are verbs.** A tab or sidebar item is somewhere to be. "Add" is not a place: it belongs on the screen it adds to.
- **Spread the weight.** Don't pile every feature on the first screen, and don't repeat other screens' actions there because people might miss them. A first screen that gathers things shows *what needs attention* and links to where it is handled.
- **Never move people to another place on their own.** Each place remembers where it was: open item, filter, scroll.
- **Three things done well beat ten.** Simple means the important things are close, not that the screen is empty.

## 2. Order and weight

- **Most important at the top, on the side reading starts.** One thing per screen is clearly the heaviest.
- **Squint.** Blur the screen (or a screenshot): what still stands out must be what matters most. If a picture, a badge or a tinted box wins, quieten it.
- **Lining up means "together", indenting means "belongs to".** Keep few left edges. An edge a few pixels off looks like a mistake.
- **Group with the quietest thing that works:** space, then a heading, then a soft tint, then a line, and a box last. No box inside a box: use padding and alignment there. A box almost as wide as the screen separates nothing.
- **Text has roles, not sizes.** Define a few (page title, section title, body, secondary, small) and use nothing else. Two neighbouring levels differ clearly, in size *or* weight *or* colour; not all three at once. Regular to bold, no thin weights, one or two families.
- **Tight line spacing only for one or two lines.** Three or more need air.
- **Cut text in the middle** when both ends tell it apart (file names, codes), otherwise at the end.
- **Larger text enlarges the content first.** Tabs and labels can grow less; what matters most stays near the top.

## 3. Colour with a job

- **Name colours by what they do** (`--text`, `--text-secondary`, `--ground`, `--group`, `--accent`, `--danger`), never by how they look, and never borrow one for another job.
- **One meaning per colour.** If the accent means "you can press this", no plain text, icon or decoration wears it.
- **Three grounds are enough:** the page, a group on it, something inside the group. Three strengths of text likewise.
- **Emphasise by filling the button, not by colouring its words,** and fill one. Bars, tabs and icons stay neutral: colour there is for a state that needs noticing.
- **A coloured icon must say something** the same icon in grey wouldn't.

## 4. Showing a lot

- **Show a few, then all.** The first few, and "Show all 48" beside the title. What opens keeps the same order and form, so it reads as the same thing grown.
- **Group by what helps now:** by time (today, this week), by progress (waiting for you, going on, done), or by kind. "Continue where you stopped" is often the most useful group.
- **Lists for words, grids for pictures.** A list fits more, scans faster and copes with long names.
- **A row is a title and one quiet line.** More than that belongs in the detail. The whole row is pressable. An arrow at its end only when it opens something deeper; a tick when it is a choice.
- **Tables:** headings are short nouns; pressing one sorts, pressing again reverses, and the direction shows. Numbers line up on the right with `font-variant-numeric: tabular-nums`. A wide table gets a faint tint on every other row.
- **Hide detail until it matters,** behind a control that says what it holds ("Delivery options", not "More"), next to it, with the common choices already outside.

## 5. Bars, sidebars and panes

- **A top bar has three places.** Start: back, show or hide the sidebar, title. Middle: the few controls used most. End: search, "More", and the one main action last. Three groups at most, with space between them.
- **When it gets narrow,** the least important items move into "More". Title, way back and main action never do.
- **Icons and words don't touch.** An icon right beside a text button reads as one button. Use an icon alone only when everyone knows it; otherwise a word.
- **Bars carry no colour of their own.** Separate them from what scrolls beneath with a soft fade or a hairline that appears only once something is under them.
- **Sidebar:** open by default where there is room, can be hidden, comes back the same way. Icons of one weight and colour.
- **List beside detail:** the chosen row stays marked for as long as its detail is open, in every pane that led there.
- **Nothing vital at the very bottom of a desktop window;** that edge is often off screen. On a phone the opposite holds: the thumb is there.
- **Lay out by the space there is, not by the device:** container queries, or breakpoints where the content breaks. Every size has the same features and the same names in the same order; changing size keeps the open item, the typed text and the scroll position.
- **Use a large screen for more at once:** fewer levels and fewer dialogs, not wider boxes and longer lines.

## 6. Buttons and menus

- **Choices in a set are the same size.** The style shows which is preferred, not the size.
- **"…" after a label** means it will ask for something first ("Export…"). No dots means it happens now.
- **A button that is working says so itself:** "Send" becomes "Sending…" with a small spinner, and keeps its width.
- **Red is a warning, not a label.** Use it for a removal someone may not expect. If they just chose "Empty trash", the button that does it needs no alarm.
- **Menus:** most used first; related items together with a line between groups; icons on every item of a group or on none; one level of submenu, about five items. An item that turns something on has a tick, or a label that says what pressing will do.
- **Optical centre.** Arrows, play signs and uneven icons are nudged by eye until they look centred.

## 7. Leaving the page for a task

- **A dialog is one closed task:** everything needed to finish it is inside. If people need to look at the page behind, or go in and out often, make it a pane or a page.
- **With typing:** a verb and "Cancel". A bare × leaves people guessing whether their choices count, so keep it for things that are only read.
- **Not an app inside the app:** one path through, no menus or tabs of its own, a title that names the task.
- Closing puts the page back exactly as it was.

## 8. Telling people something

Match how loud it is to how much it matters:

| It is | Show it |
|---|---|
| The state of one thing | On that thing, always there |
| Something that changed on this screen | A line in the page, beside what changed |
| Done, out of sight, can be undone | A short message that passes, with Undo |
| Needs the person, not this minute | A count or a "Waiting for you" group they will pass |
| Something will be lost or can't go on | A dialog, with the action in it |

- **Never raise the level to be noticed.** Two false alarms and the real one is skipped.
- **People expect success.** Report failure always, success only when it is big or happened elsewhere.
- **A count counts only what needs the person,** and disappears at zero.
- **Never greet with a dialog.** If something is wrong at the start, show the last known content and a quiet line saying what is wrong and since when.
- **Say it once.** The same fact in a badge, a banner and a list is three things to dismiss.

## 9. Waiting and starting

- **Show the frame at once,** in the shape and size of what is coming, so nothing jumps when it arrives. Last known content, marked with its time, beats an empty frame.
- **Honest progress:** even pace, no 90% in a second and the rest in minutes. If it stops, say why and what to do. Always in the same place.
- **The first screen is the start.** No logo page, no tour to memorise. Teach by letting people do the first real thing; a hint sits beside what it explains. Anything skipped can be found again.
- **Good defaults instead of setup.** Ask later, where it first matters, and never ask for what the app can find out.

## 10. Words

- **Keep a list of the app's words,** one per thing, and use it everywhere, buttons and messages alike.
- **The voice stays, the tone moves:** describe the app as a person in three or four words. A finished goal may sound warm; a payment problem is plain, exact and gives the numbers.
- **Drop "my" and "your"** where nothing is lost ("Favourites"). No "we": "Can't load the list", not "We're having trouble".
- **Say what to do, not what was wrong:** "Use at least 8 letters", not "Invalid name". If a message has to explain a lot, change the screen instead.
- **Steps that follow each other use one word for going on** ("Next" throughout), and the end says it is the end.
- **An empty screen is temporary:** say what will be here and offer the first step, but put nothing there that people need later.
- **Link words say where they lead,** never "here".
- **Read it aloud.** Cut every word that can go.

## 11. Character

- Choose one feeling the app should leave (calm, quick, playful) and let type, colour, movement and words all say it.
- Put it in one or two moments, such as the first result or a finished goal. Everywhere else, get out of the way.
- What makes something feel good is that it is fast, forgiving and even: same gap, same corner, same word, on the last screen as on the first.

## 12. Reviewing a screen that exists

Look at each screen at phone and desktop width, light and dark, full and empty. For each one, write what fails; fix the first failure on the list before the later ones.

1. Cover the navigation: does the screen still say where you are?
2. Squint: is the first thing you see the most important?
3. Point at the main action within two seconds. Is there exactly one?
4. Name the job of each colour. Does any have two?
5. Count left edges, text styles and boxes. Can one of each go?
6. Is there a fact shown twice, or a word used for two things?
7. Open the longest list and the longest name. What breaks?
8. Do the main thing, get it wrong, undo it. Did anything surprise you, jump or vanish?
9. Leave and come back. Is it where you left it?
10. Read all the words in order, aloud. Which can go?
