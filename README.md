# R Designer

A Claude Code plugin that helps you design websites, apps and UI. Ask Claude for a design, and R Designer turns it into a real designer: it asks the right questions, uses a big kit of styles, layouts, fonts and photos, and gives you a page you can edit before it's finished.

## ⬇️ Install

### 1. Copy, paste into a terminal and press Enter

```
claude plugin marketplace add nehex36/r-designer; claude plugin install r-designer@r-designer
```

**Windows:** PowerShell · **Mac:** Terminal

### 2. In Claude Code, type in the chat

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
- **UI review**: an accessibility and UX checklist
- **Screenshot to code**: rebuild a page from an image

Made by me, including 50 original brand style files. Built on open-source work by Leonxlnx, Vercel and VoltAgent: see [Credits](#credits).

## Credits

R Designer is put together by me, I wrote the router skill and the 50 *R Designer original* style files. Most of the kit is other people's open-source work, included unchanged under their MIT licences. Thank you to:

- **Leonxlnx**: [taste-skill](https://github.com/Leonxlnx/taste-skill) (Taste 2.6 and the copywriting guide) and [imagegen-skills](https://github.com/Leonxlnx/imagegen-skills) (screenshot to code)
- **Vercel**: [agent-skills](https://github.com/vercel-labs/agent-skills) (Web Interface Guidelines review)
- **VoltAgent**: [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (84 of the brand style files)

Photos, icons and fonts inside Taste keep the credit and licence files next to them. Full details: [`plugin/CREDITS.md`](plugin/CREDITS.md); licence texts: [`plugin/LICENSES/`](plugin/LICENSES/). R Designer is not affiliated with any of the brands whose public websites the style files describe.
