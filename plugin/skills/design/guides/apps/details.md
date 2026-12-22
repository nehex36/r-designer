# Finer points

For every build, websites too. Read before writing CSS. The user's answers and a chosen brand's style beat these.

## Look

- **Concentric corners.** A rounded box inside a rounded box: inner radius = outer radius minus the gap between them. When the gap is larger than the outer radius, the inner corner takes a small radius of its own.
- **Borders that suit any ground.** A decorative line is a see-through ink, `color-mix(in srgb, currentColor 12%, transparent)`, not one fixed grey, so it works on white, tint, colour and photos. The edge that shows where a control is still needs 3:1 contrast.
- **Palettes in OKLCH.** Make the steps of a colour (hover, tint, pressed, dark theme) by changing the lightness in `oklch()`: the same L looks equally light in every hue, which HSL doesn't. Check contrast on the result.
- **Gradients that stay clean.** Between two strong colours use `linear-gradient(in oklch, …)` so the middle doesn't turn grey, and look at the hues it passes through. To white, black or grey use `in oklab`. Declare a plain gradient first as the fallback.
- **Icons as heavy as the text.** An icon's line, as drawn on screen, is about as thick as the letter strokes beside it: near 1.5px beside regular 16px text, 2px or more beside bold. One set, one weight in a group.
- **Fade what is cut off.** Where a row or panel scrolls and more is hidden, fade that edge with `mask-image`. No fade at an end that has been reached, or over a control or words that must be read.
- **White product photos on a tint.** `mix-blend-mode: multiply` on the image makes its white background vanish into a light card. Light theme only, and only for cut-out style shots: in dark, give the picture its own white tile.

## Use

- **The main button stays put.** Across the steps and states of one task it sits in the same place, so pressing again never lands on something else.
- **Show the step.** A form or flow of several steps says "Step 2 of 3", with a `<progress>`, and going back keeps what was typed.
- **Selected is obvious.** A chosen option changes shape as well as colour: a tick or filled dot and a heavier border. It must still be clear in greyscale.
- **Delete sits apart.** Never put a removing action right beside Save, Close or the main button. Put it at the far end of the row or on a line of its own, quieter than the main action.
- **Readable lines.** Running text is 45 to 75 characters wide (`max-width: 65ch`) with a line height near 1.6, in apps too.
