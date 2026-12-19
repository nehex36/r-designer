# R Designer

**Install: copy, paste into a terminal, press Enter**

```
claude plugin marketplace add nehex36/r-designer; claude plugin install r-designer@r-designer
```

Windows: PowerShell · Mac: Terminal. Then open Claude Code (or type `/reload-plugins`) and ask for a design.

A Claude Code plugin for designing web pages, apps and UI. It adds one skill that loads automatically when you design something. It starts with one question: **Just build it** (it decides everything) or **Let me customize** (pop-up questions, round after round, until the look and how it works are planned. It starts with the look and feel, like a designer's first meeting: the mood, the companies and apps whose look you like and which parts to take from each (colours from one, type from another), the design language, light or dark, corners, density, and what to avoid. It shows you a short look brief to approve, and every later choice follows it; paste a detailed spec and it asks only what the spec leaves open). Behind the questions sits every part of the kit: 32 catalogues with about 3,300 choices (134 brand styles, 76 layouts, 571 section designs, 64 palettes, 60 font pairings, 570 photos, 458 icons, effects, animations, 3D pieces, mascots, wordmarks and more), offered as plain-language options that fit your earlier answers. After the look, it asks about how everything works (what each button does, whether it stays pressed, undo, empty lists, what is saved), round after round until nothing is left open. In Let me customize nothing is made up: at the end it asks whether to write the text for you or leave placeholders, then gives you an editable prototype (in every mode), you press Finish, and it turns your text into the finished product: a clearly named page (like `kiln-and-clay.html`) in your project's `r-designer` folder, or in `Documents/R Designer` when you have no project folder. In the Claude desktop app the prototype opens in the side browser: click any text and type, or mark something with the app's toolbar and write the new text, and Claude reads your edits itself. Elsewhere you write the changes in the chat. Nothing is ever copied or pasted. Real facts like prices and addresses are never invented: they stay fields for you to fill. Then it opens only the part it needs:

- **design rules for good-looking pages**, with checking tools and a photo and icon library
- **rules for headings**, buttons, forms and error messages
- **134 brand styles**: "make it look like Stripe / Linear / Apple…"
- **UI review**: Vercel's accessibility and UX checklist
- **Screenshot to code**: rebuild a page from an image

Made by me, including 50 original brand style files. Built on open-source work by Leonxlnx, Vercel and VoltAgent: see [Credits](#credits).

Cost: about 125 tokens per conversation while idle, about 5,500 when it loads (menu and checklists), plus the one guide it opens and, with project files, one short Sonnet scout run.

## Install

You need Claude Code (the desktop app's Code tab, or the `claude` command).

**From GitHub (easiest, and you get updates):** in Claude Code, type

```
/plugin marketplace add nehex36/r-designer
```
```
/plugin install r-designer@r-designer
```

then `/reload-plugins`. To update later: `/plugin marketplace update r-designer`.

**From a zip file someone sent you:**

1. Unzip this folder somewhere permanent, for example `C:\Tools\R-Designer` or `~/R-Designer`. Don't delete it afterwards.
2. In Claude Code, type:
   ```
   /plugin marketplace add C:\Tools\R-Designer
   ```
   (use the folder where you unzipped it), then:
   ```
   /plugin install r-designer@r-designer
   ```
3. Type `/reload-plugins`, or start a new session.

Or ask Claude in the Code tab: "install the plugin marketplace in C:\Tools\R-Designer and install r-designer from it".

## Use

Just ask for design work. If you work in a project folder with notes, content or code, a Sonnet "scout" agent reads it first, so you are only asked what it cannot find. Real facts like prices, names and addresses are never made up: you are asked, or you get a visible placeholder. Examples: "build a landing page for my bakery", "make this dashboard look like Linear", "review this page's accessibility", "turn this screenshot into HTML". To call it directly: `/r-designer:design`.

Taste's checking tools need Node.js 18+ installed. Everything else works without it.

## Safety note

Before sharing, R Designer was scanned with NVIDIA SkillSpector (static mode). The Taste 2.6 part is flagged as high-risk by that scanner: hundreds of matches, almost all on bundled JavaScript demo files and HTML comments, and only about half its files could be inspected. A manual review of its scripts found that they only start headless Chrome/Edge and its own Node scripts, serve pages on 127.0.0.1 only, and reach the network only through a fixed list of 9 hosts (Wikimedia, Picsum, jsDelivr, OpenStreetMap Overpass, Google Fonts). See `plugin/skills/design/guides/taste/SECURITY.md`. All other parts scanned clean or with false alarms only.

## Credits

R Designer is put together by me, I wrote the router skill and the 50 *R Designer original* style files. Most of the kit is other people's open-source work, included unchanged under their MIT licences. Thank you to:

- **Leonxlnx**: [taste-skill](https://github.com/Leonxlnx/taste-skill) (Taste 2.6 and the copywriting guide) and [imagegen-skills](https://github.com/Leonxlnx/imagegen-skills) (screenshot to code)
- **Vercel**: [agent-skills](https://github.com/vercel-labs/agent-skills) (Web Interface Guidelines review)
- **VoltAgent**: [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (84 of the brand style files)

Photos, icons and fonts inside Taste keep the credit and licence files next to them. Full details: [`plugin/CREDITS.md`](plugin/CREDITS.md); licence texts: [`plugin/LICENSES/`](plugin/LICENSES/). R Designer is not affiliated with any of the brands whose public websites the style files describe.
