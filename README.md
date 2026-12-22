# R Designer

A Claude Code plugin that helps you design websites, apps and UI. Ask Claude for a design, and R Designer turns it into a real designer: it asks the right questions, uses a big kit of styles, layouts, fonts and photos, and gives you a page you can edit before it's finished.

## ⬇️ Install

In Claude Code, choose one of the two ways:

### Way 1: type these in the chat, one at a time (press Enter after each)

```
/plugin marketplace add nehex36/r-designer
```

```
/plugin install r-designer@r-designer
```

```
/reload-plugins
```

### Way 2: paste this one message in the chat

```
Install the R Designer plugin: run `claude plugin marketplace add nehex36/r-designer` and then `claude plugin install r-designer@r-designer`
```

Claude will ask permission to run them. Say yes. Then type:

```
/reload-plugins
```

## ❓ How to use it

Type this, then your prompt with all the details about what you're building:

```
/r-designer:design
```

For example: `/r-designer:design build me a landing page for my bakery, warm and simple, with a menu and opening hours`

## What's inside

- **134 brand styles**: "make it look like Stripe / Linear / Apple…"
- **Thousands of design choices**: layouts, sections, colour palettes, font pairings, photos, icons, effects and animations
- **Design rules** for good-looking pages, with checking tools
- **Copywriting rules** for headings, buttons, forms and error messages
- **A guide for apps and tools**: which control to use, undo, sizes, empty and full screens, touch and motion, how a screen is laid out and worded, and a list for reviewing an app, informed by Apple's public design guidelines
- **Hebrew pages that look right**: Hebrew font pairings, mirroring rules and a check
- **A page check**: opens the finished page on phone and desktop and finds small buttons, hidden focus, weak contrast, dark mode and right-to-left mistakes
- **UI review**: an accessibility and UX checklist
- **Screenshot to code**: rebuild a page from an image

Made by me, including 50 original brand style files. Built on open-source work by Leonxlnx, Vercel and VoltAgent: see [Credits](#credits).

## Credits

R Designer is put together by me, I wrote the router skill and the 50 *R Designer original* style files. Most of the kit is other people's open-source work, included unchanged under their MIT licences. Thank you to:

- **Leonxlnx**: [taste-skill](https://github.com/Leonxlnx/taste-skill) (Taste 2.6 and the copywriting guide) and [imagegen-skills](https://github.com/Leonxlnx/imagegen-skills) (screenshot to code)
- **Vercel**: [agent-skills](https://github.com/vercel-labs/agent-skills) (Web Interface Guidelines review)
- **VoltAgent**: [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (84 of the brand style files)

Photos, icons and fonts inside Taste keep the credit and licence files next to them. Full details: [`plugin/CREDITS.md`](plugin/CREDITS.md); licence texts: [`plugin/LICENSES/`](plugin/LICENSES/). R Designer is not affiliated with any of the brands whose public websites the style files describe.
