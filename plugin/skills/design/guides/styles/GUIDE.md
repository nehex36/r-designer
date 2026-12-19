# Design styles

The library holds one design-system description per brand, in `<folder>/DESIGN.md` next to this guide. Files run from about 5 KB to 30 KB, so load as few as possible.

1. Read [index.md](index.md) to find the brand the user named. Match loosely: "Linear" is `linear.app`, "Mistral" is `mistral.ai`.
2. Open only that brand's `<folder>/DESIGN.md`. Never open more than one unless the user asks to compare or mix named styles, or the look brief takes parts from several references: then read only the sections for the parts taken from each (for example colours from one, typography from another) and combine them.
3. If the user named no brand, or the name matches nothing, open no style file. Suggest three to five folders from the index that fit what they are building, and ask which one they want.
4. If the user asks which styles exist, answer from the index alone.
5. Use the file's colours, type, spacing, radii and component rules as the design system. Do not copy the brand's name, logo or trademarked assets, and do not make the result pass as that company's site. Fonts named in a file are not licensed: use the substitutes it suggests or free fonts.
6. Two kinds of file live here. Files marked *R Designer original* in the index were written for R Designer from the public websites (frontmatter: `observed_from`, `observed_on`). The rest come from VoltAgent/awesome-design-md (commit `f263c87`). Both are MIT-licensed; keep a file's header lines if you copy it into a project.
