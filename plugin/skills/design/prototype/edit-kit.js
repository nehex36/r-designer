/* R Designer edit kit: makes every piece of text on the page editable, for pages open in
   Claude's own browser pane. Claude reads the edits itself with rdEditKit.collect(); nothing
   is copied or sent anywhere.
   Paste this whole file into one script element at the end of the page's body, with
   id="rd-edit-kit", so it can be removed at the finish. Never write a closing script tag
   inside this file: it would end the script early.
   - Placeholders Claude marked as <span data-ph="key" data-ph-label="Label">…</span> are kept by key.
   - Every other visible text is made editable too and reported as {was, now} when changed.
   - Text that the page's own code changes while it runs: mark its element data-rd-skip.
   While editing, buttons and links don't run, so their text can be edited too. "Try it" in the bar
   reloads the page with everything running and the edits shown; "Back to editing" returns, and
   puts back what the page had saved in this browser, so a trial leaves nothing behind.
   No network use. */
(() => {
const start = () => {
  const SKIP = 'script,style,noscript,template,textarea,input,select,option,svg,canvas,iframe,code,pre,[data-rd-skip],#rd-bar';
  const store = 'rd-edit:' + location.pathname;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(store) || '{}'); } catch (e) {}
  const TRY = 'rd-try:' + location.pathname;
  let before = null;                       // what the page had saved when the trial began
  try { before = JSON.parse(sessionStorage.getItem(TRY)); } catch (e) {}
  const trying = !!before;

  // 1. Collect fields: marked placeholders, then every other text node wrapped in a span.
  const fields = [];
  document.querySelectorAll('[data-ph]').forEach(el => {
    if (el.closest(SKIP)) return;
    fields.push({ el, key: el.dataset.ph, label: el.dataset.phLabel || el.dataset.ph, was: el.textContent.trim(), marked: true });
  });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => {
      if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const p = n.parentElement;
      if (!p || p.closest(SKIP) || p.closest('[data-ph]')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  const seen = {};
  nodes.forEach(n => {
    const was = n.nodeValue.replace(/\s+/g, ' ').trim();
    seen[was] = (seen[was] || 0) + 1;
    if (trying) {
      const p = n.parentElement, key = 'text:' + was + '#' + seen[was];
      const where = p.tagName.toLowerCase() + (p.className && typeof p.className === 'string' ? '.' + p.className.trim().split(/\s+/)[0] : '');
      fields.push({ key, was, nth: seen[was], where, marked: false });
      if (saved[key] != null) n.nodeValue = saved[key];
      return;
    }
    const span = document.createElement('span');
    span.className = 'rd-auto';
    span.textContent = n.nodeValue;
    n.replaceWith(span);
    const where = span.parentElement.tagName.toLowerCase() + (span.parentElement.className && typeof span.parentElement.className === 'string' ? '.' + span.parentElement.className.trim().split(/\s+/)[0] : '');
    fields.push({ el: span, key: 'text:' + was + '#' + seen[was], label: was.slice(0, 40), was, nth: seen[was], where, marked: false });
  });
  if (!fields.length) return;

  // 2. Style and the bar: one short line in the page's language.
  const he = /^he|^iw/i.test(document.documentElement.lang || '') || document.documentElement.dir === 'rtl';
  const TIP = trying
    ? (he ? 'מצב ניסיון: הכול עובד כמו בדף הגמור.' : 'Trying it out: everything works as on the finished page.')
    : he
    ? 'אפשר לערוך כל טקסט: ללחוץ עליו ולהקליד, או לסמן אותו בסרגל הכלים ולכתוב את הטקסט החדש. בסיום: ללחוץ Finish בצ׳אט.'
    : 'Click any text to edit it, or mark it with the toolbar and write the new text. When you’re done, press Finish in the chat.';
  const css = document.createElement('style');
  css.textContent = `
    [data-ph], .rd-auto{cursor:text;border-radius:2px}
    [data-ph]:hover, .rd-auto:hover{outline:1px dashed rgba(31,79,216,.6);outline-offset:2px}
    [data-ph]:focus, .rd-auto:focus{outline:2px solid #1f4fd8;outline-offset:2px}
    .rd-changed{outline:1px solid rgba(26,143,60,.8);outline-offset:2px}
    #rd-bar{position:fixed;z-index:2147483647;left:50%;bottom:12px;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 20px);
      display:flex;gap:12px;align-items:center;background:#111;color:#eee;border-radius:12px;padding:9px 14px;
      font:13px/1.35 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25)}
    #rd-bar button{all:unset;box-sizing:border-box;flex:none;cursor:pointer;min-height:44px;padding:0 14px;display:inline-flex;align-items:center;border-radius:8px;background:#eee;color:#111;font:600 13px/1 system-ui,sans-serif}
    #rd-bar button:focus-visible{outline:3px solid #8fb2ff;outline-offset:2px}
`;
  document.head.appendChild(css);

  const bar = document.createElement('div'); bar.id = 'rd-bar'; bar.dir = he ? 'rtl' : 'ltr';
  bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', he ? 'עריכת טקסט' : 'Text editor');
  const tip = document.createElement('span'); tip.textContent = TIP;
  const flip = document.createElement('button'); flip.type = 'button';
  flip.textContent = trying ? (he ? 'חזרה לעריכה' : 'Back to editing') : (he ? 'לנסות' : 'Try it');
  flip.addEventListener('click', () => {
    try {
      if (trying) {
        const edits = localStorage.getItem(store);
        const restore = () => {
          localStorage.clear();
          Object.entries(before).forEach(([k, v]) => localStorage.setItem(k, v));
          if (edits != null) localStorage.setItem(store, edits);
        };
        restore();
        sessionStorage.removeItem(TRY);
        // A page that saves as it closes would write the trial back. These run after its own listeners.
        for (const name of ['beforeunload', 'pagehide']) window.addEventListener(name, restore);
        for (const at of [document, window]) at.addEventListener('visibilitychange', restore);
      } else {
        update();
        sessionStorage.setItem(TRY, JSON.stringify({ ...localStorage }));
      }
    } catch (e) { return; }
    location.reload();
  });
  // While trying, only a small button at the side, clear of the page's own bars at the top and bottom.
  if (trying) { bar.append(flip); flip.title = TIP; bar.style.cssText = 'left:auto;right:0;bottom:auto;top:50%;transform:translateY(-50%);padding:6px;border-radius:12px 0 0 12px'; }
  else bar.append(tip, flip);
  document.body.append(bar);

  // Edits to text the page isn't showing now (an empty state after items were added) are kept too.
  const shown = new Set(fields.map(f => f.key));
  const away = Object.fromEntries(Object.entries(saved).filter(([k]) => !shown.has(k)));
  const addAway = data => {
    for (const [k, v] of Object.entries(away)) {
      const text = String(v).replace(/\s+/g, ' ').trim(), m = /^text:([\s\S]*)#(\d+)$/.exec(k);
      if (!m) data.fields[k] = text;
      else data.changes.push({ was: m[1], now: text, in: '', ...(m[2] > 1 ? { occurrence: Number(m[2]) } : {}) });
    }
    return data;
  };

  if (trying) {
    const text = f => String(saved[f.key] ?? f.was).replace(/\s+/g, ' ').trim();
    fields.forEach(f => { if (f.marked && saved[f.key] != null) f.el.textContent = saved[f.key]; });
    window.rdEditKit = { trying: true, collect: () => {
      const data = { fields: {}, changes: [] };
      fields.forEach(f => {
        if (f.marked) data.fields[f.key] = text(f);
        else if (text(f) !== f.was) data.changes.push({ was: f.was, now: text(f), in: f.where, ...(f.nth > 1 ? { occurrence: f.nth } : {}) });
      });
      return addAway(data);
    } };
    return;
  }

  // 3. Make fields editable; restore saved edits.
  fields.forEach(f => {
    f.el.contentEditable = 'plaintext-only';
    if (f.el.contentEditable !== 'plaintext-only') f.el.contentEditable = 'true';
    f.el.spellcheck = true;
    f.el.setAttribute('role', 'textbox'); f.el.setAttribute('aria-label', f.label);
    if (saved[f.key] != null) f.el.textContent = saved[f.key];
    f.el.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.el.blur(); } });
    f.el.addEventListener('input', update);
  });
  // While editing, links and buttons don't navigate, submit or run.
  document.addEventListener('click', e => {
    if (e.target.closest('#rd-bar')) return;
    if (e.target.closest('a,button,[role=button],label,summary')) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  const now = f => f.el.textContent.replace(/\s+/g, ' ').trim();
  function update() {
    const s = { ...away };
    fields.forEach(f => { const c = now(f) !== f.was; f.el.classList.toggle('rd-changed', c); if (c) s[f.key] = f.el.textContent; });
    try { localStorage.setItem(store, JSON.stringify(s)); } catch (e) {}
  }
  update();

  // 4. Collect: placeholders by key, every other change as {was, now}.
  const collect = () => {
    const data = { fields: {}, changes: [] };
    fields.forEach(f => {
      if (f.marked) data.fields[f.key] = now(f);
      else if (now(f) !== f.was) data.changes.push({ was: f.was, now: now(f), in: f.where, ...(f.nth > 1 ? { occurrence: f.nth } : {}) });
    });
    return addAway(data);
  };
  window.rdEditKit = { collect };
};
  // Start after the page's own scripts have drawn it (load), so app text is editable too.
  if (document.readyState === 'complete') setTimeout(start, 50);
  else window.addEventListener('load', () => setTimeout(start, 50));
})();
