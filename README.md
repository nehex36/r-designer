# R Designer

A Claude Code plugin that helps you design websites, apps and UI. Ask Claude for a design, and R Designer turns it into a real designer: it asks the right questions, uses a big kit of styles, layouts, fonts and photos, and gives you a page you can edit before it's finished.

**Install: copy, paste into a terminal, press Enter**

```
claude plugin marketplace add nehex36/r-designer; claude plugin install r-designer@r-designer
```

Windows: PowerShell · Mac: Terminal. Then open Claude Code (or type `/reload-plugins`) and ask for a design.

## How it works

1. **Ask for something**, like "build me a landing page for my bakery" or "make a habit tracker app".
2. **Pick a mode:**
   - **Just build it**: Claude decides everything.
   - **Let me customize**: Claude asks you, step by step, in simple pop-up questions. Have a detailed spec? Paste it, and it asks only what's missing.
3. **The look comes first**: the mood, the apps and brands you like and what to take from each, light or dark, what to avoid. You get a short summary to approve.
4. **Then how it works**: what each button does, undo, empty lists, what is saved.
5. **Edit the prototype**: click any text on the page and type, or mark it with the app's toolbar and write the new text.
6. **Press Finish**: you get a clearly named page, like `bakery.html`, with a link to open it.

Nothing is made up behind your back: prices, addresses and other real facts are left as fields for you to fill.

## What's inside

- **134 brand styles**: "make it look like Stripe / Linear / Apple…"
- **Thousands of design choices**: layouts, sections, colour palettes, font pairings, photos, icons, effects and animations
- **Design rules** for good-looking pages, with checking tools
- **Copywriting rules** for headings, buttons, forms and error messages
- **UI review**: an accessibility and UX checklist
- **Screenshot to code**: rebuild a page from an image

Made by me, including 50 original brand style files. Built on open-source work by Leonxlnx, Vercel and VoltAgent: see [Credits](#credits).

## More ways to use it

Examples: "build a landing page for my bakery", "make this dashboard look like Linear", "review this page's accessibility", "turn this screenshot into HTML". To call it directly: `/r-designer:design`.

If you work in a project folder with notes, content or code, a small helper reads it first, so you are only asked what it can't find.

To update later: `claude plugin marketplace update r-designer`.

Some checking tools need Node.js 18+ installed. Everything else works without it.

Cost: about 125 tokens per conversation while idle, about 5,500 when it loads.

## Other ways to install

You need Claude Code (the desktop app's Code tab, or the `claude` command).

**Inside Claude Code:** type these one at a time, then `/reload-plugins`:

```
/plugin marketplace add nehex36/r-designer
```
```
/plugin install r-designer@r-designer
```

**From a zip file someone sent you:** unzip it somewhere permanent (for example `C:\Tools\R-Designer`), then in Claude Code type `/plugin marketplace add C:\Tools\R-Designer` (your folder), then `/plugin install r-designer@r-designer`, then `/reload-plugins`.

## Safety note

Before sharing, R Designer was scanned with NVIDIA SkillSpector (static mode). The Taste 2.6 part is flagged as high-risk by that scanner: hundreds of matches, almost all on bundled JavaScript demo files and HTML comments, and only about half its files could be inspected. A manual review of its scripts found that they only start headless Chrome/Edge and its own Node scripts, serve pages on 127.0.0.1 only, and reach the network only through a fixed list of 9 hosts (Wikimedia, Picsum, jsDelivr, OpenStreetMap Overpass, Google Fonts). See `plugin/skills/design/guides/taste/SECURITY.md`. All other parts scanned clean or with false alarms only.

## Credits

R Designer is put together by me, I wrote the router skill and the 50 *R Designer original* style files. Most of the kit is other people's open-source work, included unchanged under their MIT licences. Thank you to:

- **Leonxlnx**: [taste-skill](https://github.com/Leonxlnx/taste-skill) (Taste 2.6 and the copywriting guide) and [imagegen-skills](https://github.com/Leonxlnx/imagegen-skills) (screenshot to code)
- **Vercel**: [agent-skills](https://github.com/vercel-labs/agent-skills) (Web Interface Guidelines review)
- **VoltAgent**: [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (84 of the brand style files)

Photos, icons and fonts inside Taste keep the credit and licence files next to them. Full details: [`plugin/CREDITS.md`](plugin/CREDITS.md); licence texts: [`plugin/LICENSES/`](plugin/LICENSES/). R Designer is not affiliated with any of the brands whose public websites the style files describe.
