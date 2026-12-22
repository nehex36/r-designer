// Functions check.mjs runs inside the page (Chrome's isolated world: the page's own scripts can't change them).
// Each is self-contained, because it is sent to the page as text. They return short findings, never page text.

// Shared helpers, kept on the isolated world's own global.
export function setup() {
  const visible = el => {
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && el.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  };
  const where = el => {
    const parts = [];
    for (let at = el; at && at !== document.documentElement && parts.length < 3; at = at.parentElement) {
      if (/^[a-z][\w-]{0,40}$/i.test(at.id)) { parts.unshift('#' + at.id); break; }
      const cls = [...at.classList].find(c => /^[a-z][\w-]{0,30}$/i.test(c));
      parts.unshift(at.localName + (cls ? '.' + cls : ''));
    }
    return parts.join(' > ') || 'page';
  };
  const ownText = el => [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join(' ').trim();
  const native = 'a[href],button,input:not([type="hidden"]),select,textarea,summary,label,option,[contenteditable="true"],' +
    '[role="button"],[role="link"],[role="switch"],[role="tab"],[role="checkbox"],[role="radio"],[role="menuitem"],' +
    '[role="menuitemradio"],[role="menuitemcheckbox"],[role="option"],[role="slider"],[role="gridcell"],[role="treeitem"]';
  const hidden = el => !!el.closest('[inert],[aria-hidden="true"]');
  globalThis.rd = { visible, where, ownText, native, hidden };
  return document.readyState;
}

// Phone, light: zoom, text sizes, target sizes, glass, autoplay sound, blocking dialogs in the code.
export async function phone() {
  const { visible, where, ownText, hidden } = rd;
  const out = [];
  const add = (level, code, el, what) => out.push({ level, code, where: el ? where(el) : 'page', what });
  const all = [...document.body.querySelectorAll('*')].slice(0, 6000);

  const viewport = document.querySelector('meta[name="viewport"]')?.content || '';
  const most = /maximum-scale\s*=\s*([\d.]+)/i.exec(viewport);
  if (/user-scalable\s*=\s*(no|0)/i.test(viewport) || (most && Number(most[1]) < 2))
    add('fix', 'zoom', null, 'The viewport tag stops people zooming in. Remove user-scalable and maximum-scale.');
  if (!viewport) add('fix', 'zoom', null, 'No viewport tag: phones shrink the page. Add width=device-width, initial-scale=1.');

  for (const el of all) {
    if (el.closest('svg,sup,sub') || !visible(el)) continue;
    const size = parseFloat(getComputedStyle(el).fontSize);
    if (/[\p{L}\p{N}]/u.test(ownText(el)) && size < 11 && !hidden(el))
      add('review', 'small-text', el, 'Text at ' + size.toFixed(1).replace('.0', '') + 'px. 11px is the smallest on a phone.');
    if (el.matches('input:not([type="checkbox"],[type="radio"],[type="range"],[type="color"],[type="submit"],[type="button"],[type="hidden"]),select,textarea') && size < 16)
      add('review', 'input-zoom', el, 'Field text at ' + size + 'px: iPhones zoom the page when it is tapped. Use 16px or more.');
  }

  const targets = all.filter(el => el.matches('button,input:not([type="hidden"]),select,textarea,summary,a[href],[role="button"],[role="switch"],[role="tab"],[role="checkbox"],[role="radio"],[role="menuitem"]') &&
    !el.matches(':disabled,[aria-disabled="true"]') && !hidden(el) && visible(el)).slice(0, 300);
  for (const el of targets) {
    const style = getComputedStyle(el);
    // A link inside a sentence takes the line's height. That is expected.
    if (el.localName === 'a' && style.display === 'inline' && ownText(el.parentElement).length > 0) continue;
    const boxes = [el, ...(el.labels || [])].map(e => e.getBoundingClientRect());
    let w = Math.max(...boxes.map(b => b.width)), h = Math.max(...boxes.map(b => b.height));
    if (w >= 43.5 && h >= 43.5) continue;
    el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
    const r = el.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
    const own = (px, py) => {
      const top = document.elementFromPoint(px, py);
      return !!top && (el.contains(top) || top.closest('label')?.control === el);
    };
    // The pressable area can be larger than the drawing (padding on ::before, a label).
    const reach = (dx, dy) => { let n = 0; while (n < 22 && own(x + dx * (n + 1), y + dy * (n + 1)) && own(x - dx * (n + 1), y - dy * (n + 1))) n++; return 2 * n; };
    w = Math.max(w, reach(1, 0)); h = Math.max(h, reach(0, 1));
    const least = Math.round(Math.min(w, h));
    // A text link has room around it more often than a shape: worth a look, not an error.
    if (least < 28) add(el.localName === 'a' ? 'review' : 'fix', 'target', el, 'Pressable area is ' + Math.round(w) + '×' + Math.round(h) + 'px. Aim for 44×44; 28 is the floor.');
    else if (least < 43) add('review', 'target', el, 'Pressable area is ' + Math.round(w) + '×' + Math.round(h) + 'px. Aim for 44×44 on a phone.');
  }
  scrollTo(0, 0);

  for (const v of document.querySelectorAll('video,audio'))
    if (v.autoplay && !v.muted) add('fix', 'sound', v, 'Plays sound by itself. Mute it or wait for a press.');

  let glass = false, solid = false, budget = 6000;
  const walk = rules => {
    for (const rule of rules || []) {
      if (--budget < 0) return;
      if (/prefers-reduced-transparency/.test(rule.media?.mediaText || '')) solid = true;
      const blur = rule.style?.getPropertyValue('backdrop-filter') || rule.style?.getPropertyValue('-webkit-backdrop-filter');
      if (blur && blur !== 'none') glass = true;
      if (rule.cssRules?.length) walk(rule.cssRules);
    }
  };
  for (const s of [...document.styleSheets, ...document.adoptedStyleSheets]) { try { walk(s.cssRules); } catch { /* another origin */ } }
  if (glass && !solid) add('review', 'glass', null, 'Glass without a solid version. Add a prefers-reduced-transparency rule.');

  const code = [];
  for (const s of [...document.scripts].slice(0, 40)) {
    if (s.type && !/javascript|module/i.test(s.type)) continue;
    if (!s.src) code.push(s.textContent);
    else if (new URL(s.src).origin === location.origin) {
      try { code.push(await (await fetch(s.src, { signal: AbortSignal.timeout(3000) })).text()); } catch { /* reported by look */ }
    }
  }
  code.push(...[...document.querySelectorAll('[onclick],[onsubmit]')].map(e => (e.getAttribute('onclick') || '') + ';' + (e.getAttribute('onsubmit') || '')));
  const text = code.join('\n');
  for (const name of ['alert', 'confirm', 'prompt']) {
    const own = new RegExp('(function\\s+|(const|let|var)\\s+)' + name + '\\b').test(text);
    if (new RegExp('window\\.' + name + '\\s*\\(').test(text) || (!own && new RegExp('(^|[^\\w.$])' + name + '\\s*\\(').test(text)))
      add('review', 'browser-dialog', null, 'The code calls ' + name + '(). Use undo, or the page’s own dialog.');
  }
  return out;
}

// Things that react to a press but are not controls. Returns the elements themselves, for a listener lookup.
export function pressable() {
  const { visible, native, hidden } = rd;
  return [...document.body.querySelectorAll('div,span,li,p,td,tr,img,i,b,section,article,h1,h2,h3,h4,figure,a:not([href]),svg')].filter(el =>
    visible(el) && !hidden(el) && !el.closest(native) && !el.querySelector(native) && !el.closest('#rd-bar') &&
    el.getBoundingClientRect().width * el.getBoundingClientRect().height < innerWidth * innerHeight * .6).slice(0, 400);
}
export function describePressable(listening) {
  const { where } = rd;
  const list = globalThis.rdPressable, hit = new Set(listening);
  const sure = el => el.hasAttribute('onclick') || (getComputedStyle(el).cursor === 'pointer' && getComputedStyle(el.parentElement).cursor !== 'pointer');
  const chosen = list.filter((el, i) => hit.has(i) || sure(el));
  // A listener alone can belong to a list that is empty now, waiting for its buttons.
  return chosen.filter(el => !chosen.some(o => o !== el && o.contains(el))).map(el => sure(el) ? {
    level: 'fix', code: 'fake-button', where: where(el),
    what: 'Reacts to a press but is not a control: no keyboard, no screen reader. Use <button> or <a href>.'
  } : {
    level: 'review', code: 'press-listener', where: where(el),
    what: 'Listens for presses and holds no control now. Fine for a list that is empty; otherwise use <button>.'
  });
}

// Keyboard: remember how each control looks at rest, then compare after a real Tab press.
export function restingLooks() {
  const style = document.createElement('style');
  style.textContent = '*,*::before,*::after{transition:none!important}';
  document.documentElement.append(style);
  const props = ['outlineStyle', 'outlineWidth', 'outlineColor', 'boxShadow', 'borderTopColor', 'borderBottomColor', 'borderLeftColor',
    'borderTopWidth', 'borderBottomWidth', 'backgroundColor', 'backgroundImage', 'color', 'textDecorationLine', 'transform', 'opacity', 'content', 'width', 'height'];
  const look = el => [el, el.parentElement, el.parentElement?.parentElement, el.parentElement?.parentElement?.parentElement, el.nextElementSibling, el.previousElementSibling, el.labels?.[0]].filter(Boolean).flatMap(e =>
    [null, '::before', '::after'].map(p => {
      const s = getComputedStyle(e, p);
      // An outline that isn't drawn can still change colour. It shows nothing.
      return props.map(k => (/^outline/.test(k) && (s.outlineStyle === 'none' || parseFloat(s.outlineWidth) === 0)) ? '' : s[k]).join('|');
    })).join('\n');
  const focusable = [...document.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex]')]
    .filter(el => el.tabIndex >= 0 && !el.matches(':disabled') && rd.visible(el) && !el.closest('[inert]'));
  // Start from the top of the page, also when a field took the focus on arrival.
  const top = document.createElement('span');
  top.tabIndex = -1;
  document.body.prepend(top);
  top.focus({ preventScroll: true });
  top.remove();
  globalThis.rdRest = { look, map: new Map(focusable.map(el => [el, look(el)])), seen: new Set() };
  return focusable.length;
}
export function focusedLook() {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return { end: true };
  const { look, map, seen } = rdRest;
  if (seen.has(el)) return { end: true };
  seen.add(el);
  if (!map.has(el) || el.localName === 'iframe') return {};
  return { hidden: look(el) === map.get(el), where: rd.where(el) };
}

// Reduced motion: what is still moving.
export function stillMoving() {
  const { visible, where } = rd;
  const out = [];
  for (const a of document.getAnimations()) {
    const el = a.effect?.target;
    if (a.playState !== 'running' || a.timeline !== document.timeline || !el || !visible(el)) continue;
    const moves = a.effect.getKeyframes().some(k => ['transform', 'translate', 'rotate', 'scale', 'left', 'top', 'right', 'bottom', 'offsetDistance', 'backgroundPosition', 'backgroundPositionX'].some(p => p in k));
    if (moves && a.effect.getComputedTiming().endTime > 1000)
      out.push({ level: 'review', code: 'reduced-motion', where: where(el), what: 'Still moves when the user asked for less motion. Stop it or use a fade.' });
  }
  for (const v of document.querySelectorAll('video'))
    if (!v.paused && visible(v)) out.push({ level: 'review', code: 'reduced-motion', where: where(v), what: 'The film still plays when the user asked for less motion. Show a still.' });
  return out;
}

export function ground() {
  for (const el of [document.body, document.documentElement]) {
    const c = getComputedStyle(el).backgroundColor;
    if (c !== 'rgba(0, 0, 0, 0)') return c;
  }
  return 'none';
}

// Hebrew and Arabic.
export function rightToLeft() {
  const { visible, where, ownText } = rd;
  const RTL = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]/g, LATIN = /[A-Za-z]/g, ARABIC = /[\u0600-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/;
  const count = (s, re) => (s.match(re) || []).length;
  const words = document.body.innerText, lang = document.documentElement.lang;
  const named = /^(he|iw|ar|fa|ur)\b/i.test(lang);
  if (!named && count(words, RTL) <= count(words, LATIN)) return { rtl: false, findings: [] };
  const out = [];
  const add = (level, code, el, what) => out.push({ level, code, where: el ? where(el) : 'page', what });
  if (!named) add('fix', 'rtl-lang', null, 'The page is mostly Hebrew or Arabic. Set lang on <html>.');
  if (getComputedStyle(document.documentElement).direction !== 'rtl' && getComputedStyle(document.body).direction !== 'rtl')
    add('fix', 'rtl-dir', null, 'The page reads right to left. Set dir="rtl" on <html>.');
  const all = [...document.body.querySelectorAll('*')].slice(0, 6000).filter(visible);
  const mainly = el => { const t = el.innerText || ''; return count(t, RTL) > count(t, LATIN); };
  const faces = new Map();
  for (const el of all) {
    const s = getComputedStyle(el), t = ownText(el), letters = count(t, RTL);
    if (parseFloat(s.borderLeftWidth) >= 2 && !parseFloat(s.borderRightWidth) && !parseFloat(s.borderTopWidth) && !parseFloat(s.borderBottomWidth) && mainly(el))
      add('review', 'rtl-edge', el, 'The line is on the left, where the text ends. Use border-inline-start.');
    if (/[→⟶➔➜⇒]/.test(t + getComputedStyle(el, '::before').content + getComputedStyle(el, '::after').content) && mainly(el))
      add('review', 'rtl-arrow', el, 'Forward points left here. Use ← unless this means “to the right”.');
    if (letters < 2) continue;
    if (letters > count(t, LATIN) && !/^(inline|contents)/.test(s.display) &&
        (/^(-webkit-)?left$/.test(s.textAlign) || (s.textAlign === 'start' && s.direction === 'ltr')))
      add('review', 'rtl-align', el, 'Hebrew or Arabic text starts at the left. Use text-align: start inside dir="rtl".');
    const gap = parseFloat(s.letterSpacing) / parseFloat(s.fontSize);
    if (ARABIC.test(t) && Math.abs(gap) > .001) add('fix', 'rtl-spacing', el, 'Letter-spacing breaks joined Arabic letters. Set it to 0.');
    else if (gap < -.015) add('review', 'rtl-spacing', el, 'Hebrew letters crowd at ' + gap.toFixed(3) + 'em. Set letter-spacing to 0.');
    const first = s.fontFamily.split(',')[0].trim().replace(/^["']|["']$/g, '');
    const key = first + '|' + s.fontWeight;
    if (!/^(system-ui|-apple-system|BlinkMacSystemFont|ui-[\w-]+|sans-serif|serif|monospace|cursive|fantasy|math)$/i.test(first) && !faces.has(key) && faces.size < 12)
      faces.set(key, { el, first, letters: Math.max(letters, 2), where: where(el) });
  }
  globalThis.rdFaces = [...faces.values()];
  return { rtl: true, findings: out, faces: globalThis.rdFaces.map(({ first, letters, where }) => ({ first, letters, where })) };
}
