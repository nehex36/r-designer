# Hebrew and Arabic pages

For any page whose main language is Hebrew or Arabic, and for the right-to-left half of a page in two languages. Taste and the brand styles were made for Latin letters: where they disagree with this guide, this guide wins.

## Set it up

```html
<html lang="he" dir="rtl">
```

Write the CSS with sides that follow the language, so the whole layout mirrors by itself:

| Not | But |
|---|---|
| `margin-left`, `padding-right`, `left: 0` | `margin-inline-start`, `padding-inline-end`, `inset-inline-start: 0` |
| `text-align: left` | `text-align: start` |
| `border-left`, `border-top-left-radius` | `border-inline-start`, `border-start-start-radius` |

Copied parts (Taste sections, components, layouts) often use left and right: change them as you paste. `translateX`, gradients, `background-position` and scroll animations don't mirror by themselves: flip their sign with `[dir="rtl"]`.

## Mirror, and don't mirror

- **Mirror:** the order of columns and navigation, sidebars, back and next, tabs, steps, carousels and their dots, sliders, progress bars, switches, star ratings, icons that show text lines or movement forward. Forward points **left**: `←`, not `→`. Back points right.
- **Don't mirror:** photographs, logos, video and its play controls, clocks, ticks, magnifiers and other real objects, charts' numbers, code, and a control that means a real side ("align left").
- **Numbers keep their order.** Phone numbers, prices, dates and Latin names inside Hebrew text go in `<bdi>` or `<span dir="ltr">`, or their punctuation jumps to the wrong end. Fields for email, URL, phone and card number get `dir="ltr"`, with `text-align: end` so they still line up on the right.
- A paragraph of three lines or more in another language aligns to its own side. Items in one list all align the same way.

## Type

- **The font must contain the letters.** Most fonts in the kit have no Hebrew: the browser then swaps in a system font without a word, and the design is gone. Pick from `node "<skill folder>/pickers/fit.mjs" fonts --lang he --words "<mood>"`. For Arabic there is no list in the kit: choose a family whose Google Fonts page lists Arabic (such as Cairo, Tajawal, IBM Plex Sans Arabic or Amiri), and check it.
- **A brand look on a Hebrew page:** keep its colours, radii, spacing and components, and swap its family for the nearest one with Hebrew (a neutral sans → Heebo, a soft one → Rubik, an elegant serif → Frank Ruhl Libre).
- **Taste's own font draw is Latin only:** replace its families in `font.css` and skip `--type` and `--display`. Its drawn wordmarks (`type.mjs wordmark`) also need a family with Hebrew; without one, set the name as ordinary text.
- Load the family and name a fallback that has Hebrew: `font-family: "Frank Ruhl Libre", "Times New Roman", serif` or `"Heebo", "Segoe UI", Arial, sans-serif`.
- **No capitals exist.** Uppercase labels do nothing in Hebrew: show rank with size and weight. No italics either: use weight or colour.
- Hebrew looks small beside Latin capitals: about 2px larger evens it out. Arabic about 10% larger, with more line height.
- Letter-spacing 0. Ignore the tight tracking the styles ask for on large headings; in Arabic any spacing breaks the joined letters.
- Line height 1.5 to 1.7 for reading, 1.1 to 1.25 for headings.
- No vowel marks, except in a name or word that would be misread.

## Words

- Write in the language from the start; never translate an English sentence word for word. The copy rules hold, but not the English word lists.
- Hebrew forces a gender on verbs. For buttons use the noun or infinitive form (`שמירה`, `להזמין שולחן`, `הוספה לסל`) and keep to one form on the whole page. For sentences prefer the plural or a neutral wording; ask the user if the brand speaks to one group.
- Dates, times and money: `new Intl.DateTimeFormat('he-IL')`, `new Intl.NumberFormat('he-IL', { style: 'currency', currency: 'ILS' })`. The week starts on Sunday. Hebrew uses ordinary digits; for Arabic ask which digits the audience uses.
- Use `״` and `׳` in abbreviations, `₪` for shekels.

## Check

```sh
node "<skill folder>/checks/check.mjs" <page>.html --kind <kind>
```

On a Hebrew or Arabic page it also looks for letters drawn in a different font than the one asked for, text aligned to the wrong side, one-sided borders on the wrong side, and arrows that point backwards. Then look at the phone view yourself: does the eye start at the top right, and does every "next" lead left?
