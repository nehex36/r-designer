/* R Designer edit kit: makes every piece of text on the page editable, for pages open in
   Claude's own browser pane. Claude reads the edits itself with rdEditKit.collect(); nothing
   is copied or sent anywhere.
   Paste this whole file into one script element at the end of the page's body, with
   id="rd-edit-kit", so it can be removed at the finish. Never write a closing script tag
   inside this file: it would end the script early.
   - Placeholders Claude marked as <span data-ph="key" data-ph-label="Label">…</span> are kept by key.
   - Every other visible text is made editable too and reported as {was, now} when changed.
   - Text that the page's own code changes while it runs: mark its element data-rd-skip.
   While editing, buttons and links don't run, so their text can be edited too.
   No network use. */
(() => {
const start = () => {
  const SKIP = 'script,style,noscript,template,textarea,input,select,option,svg,canvas,iframe,code,pre,[data-rd-skip],#rd-bar';
  const store = 'rd-edit:' + location.pathname;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(store) || '{}'); } catch (e) {}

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
  const TIP = he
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
`;
  document.head.appendChild(css);

  const bar = document.createElement('div'); bar.id = 'rd-bar'; bar.dir = he ? 'rtl' : 'ltr';
  bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', he ? 'עריכת טקסט' : 'Text editor');
  const tip = document.createElement('span'); tip.textContent = TIP;
  bar.append(tip); document.body.append(bar);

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
    const s = {};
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
    return data;
  };
  window.rdEditKit = { collect };
};
  // Start after the page's own scripts have drawn it (load), so app text is editable too.
  if (document.readyState === 'complete') setTimeout(start, 50);
  else window.addEventListener('load', () => setTimeout(start, 50));
})();
