# Touch and motion in apps

For controls, sheets, drags and swipes. Scroll motion on websites is Taste's `motion.md`; its "never a bounce" still holds there.

Motion in an app explains what happened. The more often an action is used, the less it moves; something pressed all day has a pressed state and nothing else.

## Rules

1. **React on press, act on release.** The pressed look appears on `pointerdown` with no fade-in, and fades out after. `:active` does this for a real `<button>`. The action runs on `click`, so sliding off the button cancels it.
2. **No waiting.** Nothing is delayed to let an animation finish. No double-tap where a single tap also does something: it makes every single tap wait.
3. **Always interruptible.** A moving panel can be caught, turned round or sent elsewhere, from where it is now and at the speed it has now. CSS transitions reverse from their current position; `@keyframes` don't, so never use keyframes for something a user can interrupt.
4. **Out the way it came in.** A sheet from the bottom leaves by the bottom. A menu grows from the button that opened it (`transform-origin` at that button) and shrinks back into it.
5. **No bounce by default.** Something opened with a tap settles without overshoot (damping 1). A slight overshoot (damping 0.8) only when the user threw it.
6. **Follow the finger exactly** while dragging: 1:1, from the point where it was grabbed, no easing.
7. **Wait about 10px** before deciding it is a drag, then fix its direction. Until then it can still be a tap or a scroll.
8. **Release by speed, not only by place.** Work out where the throw would have ended and go to the snap point nearest to that. A short quick flick is enough.
9. **Resist at the edge.** Past the limit it follows less and less, never a hard stop.
10. **Always another way.** Every drag and swipe has a button, and works from the keyboard.
11. **Reduced motion:** slides, zooms and bounces become a short fade, and parallax, autoplay and idle movement stop. The feedback stays.
12. Move only `transform` and `opacity`. Typical times: 100 to 200ms for a small control, 250 to 400ms for a panel.

```css
.button { transition: background-color .25s, transform .25s; touch-action: manipulation; }
.button:active { background-color: var(--pressed); transform: scale(.97); transition-duration: 0s; }
@media (prefers-reduced-motion: reduce) { .button:active { transform: none; } }
```

## Small finishes

Use one where it explains the change, not on every control.

- **Save confirmed:** the check appears on the control itself with one short pulse (scale to about 1.05 and back, once), and only after the save succeeded. The words or the check say it too, not the pulse alone. Skip it for something saved all day.
- **A card or row that opens into its detail:** grow that same element into the detail and shrink it back, rather than showing an unrelated new box. `document.startViewTransition()` with the same `view-transition-name` on both does this; where it isn't supported, the change is simply instant.
- **An icon that changes** (copy to check, play to pause): stack the two and crossfade them in 150 to 200ms, the outgoing one blurring about 4px as it fades. This short blur on an icon is the one exception to rule 12.

Under reduced motion there is no pulse, growth or blur: the new state appears, or fades.

## Ready code

`motion-kit.js` in this folder has no dependencies. Paste it into the page's script when the app has something to drag or throw; don't write your own.

- `spring({ from, to, velocity, damping, response, onUpdate, onRest })` returns `{ stop, retarget(to, velocity), value, velocity }`. `response` is roughly the time in seconds (0.3 to 0.4 suits most panels). Under reduced motion it goes straight to the end.
- `project(velocity)` is how far a throw would travel, in px, from its speed in px per second.
- `nearest(value, points)` picks the snap point.
- `rubberband(over, size)` is how far to move for `over` px past the edge.
- `draggable(el, { axis, points, start, handle, onMove, onSettle })` puts it together: 10px threshold, 1:1 follow, resistance, throw and snap, and it can be caught in mid-air. Returns `{ to(point), position, destroy() }`.

A sheet with three heights:

```js
const sheetEl = document.querySelector('.sheet');
const sheet = draggable(sheetEl, {
  axis: 'y',
  points: [0, 320, 640],            // px moved down: open, half, closed
  start: 320,
  handle: sheetEl.querySelector('.sheet__grip'),
  onSettle: point => { sheetEl.inert = point === 640; }
});
closeButton.addEventListener('click', () => sheet.to(640));
```

The kit sets `touch-action` on the handle (`pan-x` for an up-and-down drag, `pan-y` for a sideways one), so the page doesn't move under the drag and still scrolls the other way. In a list whose rows swipe sideways, that is what keeps the list scrolling.
