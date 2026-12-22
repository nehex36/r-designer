/* R Designer motion kit: springs, throws and drags for web apps. No dependencies, no network.
   Rules and examples: touch-and-motion.md. */
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* How far something thrown at `velocity` px/s would travel before it stopped, like a scroll. */
const project = (velocity, deceleration = 0.998) => (velocity / 1000) * deceleration / (1 - deceleration);

const nearest = (value, points) =>
  points.reduce((best, p) => (Math.abs(p - value) < Math.abs(best - value) ? p : best));

/* Movement for `over` px past an edge, on a surface `size` px long. Follows less and less, never past `size`. */
const rubberband = (over, size, give = 0.55) => {
  const far = Math.abs(over);
  return Math.sign(over) * (far * size * give) / (size + give * far);
};

/* A spring that can be stopped or sent elsewhere at any moment, keeping its position and speed.
   damping 1 = no overshoot; 0.8 = slight, only for something the user threw. */
function spring({ from, to, velocity = 0, damping = 1, response = 0.35, onUpdate, onRest }) {
  let x = from, v = velocity, target = to, last = 0, frame = 0;
  const stiffness = (2 * Math.PI / response) ** 2;
  const drag = 4 * Math.PI * damping / response;
  const rest = () => { x = target; v = 0; frame = 0; onUpdate(x); onRest?.(x); };
  const step = now => {
    let left = Math.min(0.064, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    while (left > 0) {                       // small fixed steps: stable on a slow frame
      const dt = Math.min(left, 0.004);
      v += (-stiffness * (x - target) - drag * v) * dt;
      x += v * dt;
      left -= dt;
    }
    if (Math.abs(x - target) < 0.3 && Math.abs(v) < 8) return rest();
    onUpdate(x);
    frame = requestAnimationFrame(step);
  };
  const run = () => {
    if (reducedMotion()) return rest();
    if (!frame) { last = 0; frame = requestAnimationFrame(step); }
  };
  run();
  return {
    stop() { cancelAnimationFrame(frame); frame = 0; },
    retarget(next, speed = v) { target = next; v = speed; run(); },
    get value() { return x; },
    get velocity() { return v; }
  };
}

function draggable(el, { axis = 'y', points, start = points[0], handle = el, onMove, onSettle }) {
  const min = Math.min(...points), max = Math.max(...points);
  const along = e => (axis === 'y' ? e.clientY : e.clientX);
  const across = e => (axis === 'y' ? e.clientX : e.clientY);
  let position = start, motion = null, grab = null;

  const place = value => {
    position = value;
    el.style.transform = axis === 'y' ? `translateY(${value}px)` : `translateX(${value}px)`;
    onMove?.(value);
  };
  const settle = (to, velocity = 0, thrown = false) => {
    motion?.stop();
    motion = spring({
      from: position, to, velocity, damping: thrown ? 0.8 : 1, onUpdate: place,
      onRest: point => { motion = null; onSettle?.(point); }
    });
  };
  const down = e => {
    if (grab || !e.isPrimary || e.button > 0) return;
    const moving = !!motion;
    motion?.stop();                          // caught in mid-air
    motion = null;
    grab = { id: e.pointerId, along: along(e), across: across(e), from: position, on: false, moving, trail: [[e.timeStamp, along(e)]] };
    // On the window: a fast mouse can leave a small handle before the drag has begun.
    for (const [name, fn] of Object.entries(during)) addEventListener(name, fn);
  };
  const release = () => { grab = null; for (const [name, fn] of Object.entries(during)) removeEventListener(name, fn); };
  const move = e => {
    if (!grab || e.pointerId !== grab.id) return;
    const delta = along(e) - grab.along;
    if (!grab.on) {
      const side = Math.abs(across(e) - grab.across);
      if (Math.max(Math.abs(delta), side) < 10) return;
      if (side > Math.abs(delta)) return up(e);         // the other direction: not ours
      grab.on = true;
      grab.along = along(e);                            // no jump when the drag begins
      handle.setPointerCapture(e.pointerId);
    }
    grab.trail.push([e.timeStamp, along(e)]);
    while (grab.trail.length > 2 && e.timeStamp - grab.trail[0][0] > 80) grab.trail.shift();
    const raw = grab.from + along(e) - grab.along;
    const size = max - min || 1;
    place(raw < min ? min + rubberband(raw - min, size) : raw > max ? max + rubberband(raw - max, size) : raw);
  };
  const up = e => {
    if (!grab || e.pointerId !== grab.id) return;
    const { on, moving, trail } = grab;
    release();
    if (!on) { if (moving) settle(nearest(position, points)); return; }
    const [t0, p0] = trail[0], [t1, p1] = trail.at(-1);
    const held = e.timeStamp - t1 > 80;                 // stopped before letting go: not a throw
    const velocity = held || t1 === t0 ? 0 : (p1 - p0) / (t1 - t0) * 1000;
    settle(nearest(position + project(velocity), points), velocity, Math.abs(velocity) > 200);
    // The click that follows a drag must not press what is under the pointer.
    const swallow = c => { c.stopPropagation(); c.preventDefault(); };
    handle.addEventListener('click', swallow, { capture: true, once: true });
    setTimeout(() => handle.removeEventListener('click', swallow, { capture: true }), 0);
  };
  const cancel = e => {
    if (!grab || e.pointerId !== grab.id) return;
    const { on, moving } = grab;
    release();
    if (on || moving) settle(nearest(position, points));
  };

  // The page can still scroll in the other direction.
  if (getComputedStyle(handle).touchAction === 'auto') handle.style.touchAction = axis === 'y' ? 'pan-x' : 'pan-y';
  const during = { pointermove: move, pointerup: up, pointercancel: cancel };
  handle.addEventListener('pointerdown', down);
  place(start);
  return {
    to: point => settle(point),
    get position() { return position; },
    destroy() {
      motion?.stop();
      release();
      handle.removeEventListener('pointerdown', down);
    }
  };
}
