/* R Designer edit kit: makes every piece of text on the page editable.
   Paste this whole file into one script element at the end of the page's body, with
   id="rd-edit-kit", so it can be removed at the finish. Never write a closing script tag
   inside this file: it would end the script early.
   - Placeholders Claude marked as <span data-ph="key" data-ph-label="Label">…</span> are kept by key.
   - Every other visible text is made editable too and reported as {was, now} when changed.
   - Text that the page's own code changes while it runs: mark its element data-rd-skip.
   While editing, buttons and links don't run, so their text can be edited too.
   With data-mode="pane" on the script element (the page is open in Claude's own browser
   pane), the bar has no Copy button: Claude reads the edits itself with rdEditKit.collect().
   No network use; edits are kept in this browser (localStorage) until the page is rebuilt. */
(() => {
  const SKIP = 'script,style,noscript,template,textarea,input,select,option,svg,canvas,iframe,code,pre,[data-rd-skip],#rd-bar,#rd-help,#rd-out';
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

  // 2. Style and the bar: one short line in the page's language, one button.
  const pane = (document.getElementById('rd-edit-kit') || {}).dataset?.mode === 'pane';
  const he = /^he|^iw/i.test(document.documentElement.lang || '') || document.documentElement.dir === 'rtl';
  const T = he ? {
    tip: 'אפשר לערוך כל טקסט: פשוט ללחוץ עליו ולהקליד. בסיום: ללחוץ על "העתקה", להדביק בצ׳אט עם Claude ‏(Ctrl+V) וללחוץ Enter.',
    pane: 'אפשר לערוך כל טקסט: פשוט ללחוץ עליו ולהקליד. בסיום: לחזור לצ׳אט וללחוץ "סיום".',
    copy: 'העתקה', done: 'הועתק ✓ עכשיו להדביק בצ׳אט וללחוץ Enter', manual: 'ההעתקה נחסמה: ללחוץ Ctrl+C, להדביק בצ׳אט וללחוץ Enter'
  } : {
    tip: 'Click any text to edit it. When you’re done, press Copy, paste it into the Claude chat (Ctrl+V) and press Enter.',
    pane: 'Click any text to edit it. When you’re done, go back to the chat and press Finish.',
    copy: 'Copy', done: 'Copied ✓ Now paste it in the chat and press Enter', manual: 'Copying was blocked: press Ctrl+C, paste it in the chat and press Enter'
  };
  const css = document.createElement('style');
  css.textContent = `
    [data-ph], .rd-auto{outline:1px dashed rgba(31,79,216,.45);outline-offset:2px;border-radius:2px;cursor:text}
    [data-ph]{outline:2px dashed rgba(31,79,216,.7)}
    [data-ph]:focus, .rd-auto:focus{outline:2px solid #1f4fd8;background:rgba(31,79,216,.07)}
    .rd-changed{outline-color:rgba(26,143,60,.85)!important}
    #rd-bar{position:fixed;z-index:2147483647;left:50%;bottom:12px;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 20px);
      display:flex;gap:12px;align-items:center;background:#111;color:#eee;border-radius:12px;padding:8px 8px 8px 14px;
      font:13px/1.35 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25)}
    #rd-bar[dir=rtl]{padding:8px 14px 8px 8px}
    #rd-bar button{font:inherit;font-weight:600;border:0;border-radius:8px;padding:8px 16px;cursor:pointer;background:#2f6bff;color:#fff;white-space:nowrap}
    #rd-bar button:focus-visible{outline:3px solid #8fb0ff;outline-offset:2px}
    #rd-out{position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none;border:0;padding:0;resize:none}`;
  document.head.appendChild(css);

  const bar = document.createElement('div'); bar.id = 'rd-bar'; bar.dir = he ? 'rtl' : 'ltr';
  bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', he ? 'עריכת טקסט' : 'Text editor');
  const tip = document.createElement('span'); tip.textContent = pane ? T.pane : T.tip;
  const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = T.copy;
  const out = document.createElement('textarea'); out.id = 'rd-out'; out.readOnly = true; out.tabIndex = -1; out.setAttribute('aria-hidden', 'true');
  if (pane) bar.append(tip); else bar.append(tip, btn);
  document.body.append(out, bar);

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
  btn.onclick = async () => {
    const text = 'My R Designer text:\n' + JSON.stringify(collect(), null, 1);
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {}
    if (!ok) { out.value = text; out.select(); try { ok = document.execCommand('copy'); } catch (e) {} }
    tip.textContent = ok ? T.done : T.manual;
    btn.textContent = ok ? T.copy + ' ✓' : T.copy;
    if (!ok) { out.focus(); out.select(); }
    setTimeout(() => { tip.textContent = pane ? T.pane : T.tip; btn.textContent = T.copy; }, 6000);
  };
})();
