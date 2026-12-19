/* R Designer edit kit: makes every piece of text on the page editable.
   Paste this whole file into one script element at the end of the page's body, with
   id="rd-edit-kit", so it can be removed at the finish. Never write a closing script tag
   inside this file: it would end the script early.
   - Placeholders Claude marked as <span data-ph="key" data-ph-label="Label">…</span> are kept by key.
   - Every other visible text is made editable too and reported as {was, now} when changed.
   - Text that the page's own code changes while it runs: mark its element data-rd-skip.
   The bar's "Edit text / Use the page" switch turns editing off to try buttons and links.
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

  // 2. Style and controls.
  const css = document.createElement('style');
  css.textContent = `
    body.rd-editing [data-ph], body.rd-editing .rd-auto{outline:1px dashed rgba(31,79,216,.45);outline-offset:2px;border-radius:2px;cursor:text}
    body.rd-editing [data-ph]{outline:2px dashed rgba(31,79,216,.7)}
    body.rd-editing [data-ph]:focus, body.rd-editing .rd-auto:focus{outline:2px solid #1f4fd8;background:rgba(31,79,216,.07)}
    body.rd-editing .rd-changed{outline-color:rgba(26,143,60,.8)!important}
    #rd-bar{position:fixed;z-index:2147483647;left:50%;bottom:14px;transform:translateX(-50%);width:min(760px,calc(100vw - 20px));
      background:#111;color:#fff;border-radius:14px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.3);padding:12px 14px}
    #rd-bar .rd-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
    #rd-bar b{font-size:15px}#rd-bar .rd-count{color:#bbb;margin-left:auto}
    #rd-bar ol{margin:6px 0 10px 18px;padding:0;color:#ddd}#rd-bar li{margin:1px 0}
    #rd-bar kbd{background:#333;border-radius:4px;padding:0 5px;font:12px ui-monospace,Consolas,monospace}
    #rd-bar button{font:inherit;font-weight:600;border:0;border-radius:9px;padding:9px 14px;cursor:pointer}
    #rd-copy{background:#2f6bff;color:#fff}#rd-mode{background:#333;color:#fff}#rd-hide{background:transparent;color:#aaa;padding:4px 8px!important}
    #rd-bar button:focus-visible{outline:3px solid #8fb0ff;outline-offset:2px}
    #rd-msg{margin-top:8px;padding:8px 10px;border-radius:8px;background:#1d3a1f;color:#c9f5cf;display:none}
    #rd-out{width:100%;height:120px;margin-top:8px;font:12px ui-monospace,Consolas,monospace;border-radius:8px;display:none}
    #rd-bar.rd-small ol, #rd-bar.rd-small #rd-msg{display:none!important}`;
  document.head.appendChild(css);
  document.body.classList.add('rd-editing');

  const bar = document.createElement('div'); bar.id = 'rd-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Text editor');
  bar.innerHTML = `
    <div class="rd-row"><b>Edit the text</b><span class="rd-count"></span><button type="button" id="rd-hide" aria-expanded="true">Hide help</button></div>
    <ol>
      <li>Click any text on the page and type. Changed text turns green.</li>
      <li>When you're done, press <b>Copy my text</b>.</li>
      <li>Go back to the Claude chat, paste it (<kbd>Ctrl</kbd>+<kbd>V</kbd>, on a Mac <kbd>⌘</kbd>+<kbd>V</kbd>) and press <kbd>Enter</kbd>. Claude then builds the finished version.</li>
    </ol>
    <div class="rd-row"><button type="button" id="rd-copy">Copy my text</button><button type="button" id="rd-mode" aria-pressed="false">Use the page instead</button></div>
    <div id="rd-msg" role="status" aria-live="polite"></div>
    <textarea id="rd-out" readonly aria-label="Your text: copy all of it and paste it into the Claude chat"></textarea>`;
  document.body.appendChild(bar);
  const $ = id => bar.querySelector('#' + id);
  const count = bar.querySelector('.rd-count');

  // 3. Make fields editable; restore saved edits.
  let editing = true;
  const setEditable = on => fields.forEach(f => {
    f.el.contentEditable = on ? 'plaintext-only' : 'false';
    if (on && f.el.contentEditable !== 'plaintext-only') f.el.contentEditable = 'true';
    f.el.spellcheck = on;
    if (on) { f.el.setAttribute('role', 'textbox'); f.el.setAttribute('aria-label', f.label); } else { f.el.removeAttribute('role'); }
  });
  fields.forEach(f => {
    if (saved[f.key] != null) f.el.textContent = saved[f.key];
    f.el.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.el.blur(); } });
    f.el.addEventListener('input', update);
  });
  // While editing, links and buttons don't navigate, submit or run.
  document.addEventListener('click', e => {
    if (!editing || e.target.closest('#rd-bar')) return;
    if (e.target.closest('a,button,[role=button],label,summary')) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  setEditable(true);

  const now = f => f.el.textContent.replace(/\s+/g, ' ').trim();
  function update() {
    let changed = 0; const s = {};
    fields.forEach(f => {
      const c = now(f) !== f.was; f.el.classList.toggle('rd-changed', c);
      if (c) { changed++; s[f.key] = f.el.textContent; }
    });
    const open = fields.filter(f => f.marked && /^\[.*\]$/.test(now(f))).length;
    count.textContent = `${changed} changed` + (open ? ` · ${open} placeholder${open > 1 ? 's' : ''} still empty` : '');
    try { localStorage.setItem(store, JSON.stringify(s)); } catch (e) {}
  }
  update();

  $('rd-mode').onclick = () => {
    editing = !editing; setEditable(editing);
    document.body.classList.toggle('rd-editing', editing);
    $('rd-mode').textContent = editing ? 'Use the page instead' : 'Back to editing text';
    $('rd-mode').setAttribute('aria-pressed', String(!editing));
  };
  $('rd-hide').onclick = () => {
    const small = bar.classList.toggle('rd-small');
    $('rd-hide').textContent = small ? 'Show help' : 'Hide help';
    $('rd-hide').setAttribute('aria-expanded', String(!small));
  };

  // 4. Copy: placeholders by key, every other change as {was, now}.
  $('rd-copy').onclick = async () => {
    const out = { fields: {}, changes: [] };
    fields.forEach(f => {
      if (f.marked) out.fields[f.key] = now(f);
      else if (now(f) !== f.was) out.changes.push({ was: f.was, now: now(f), in: f.where, ...(f.nth > 1 ? { occurrence: f.nth } : {}) });
    });
    const text = 'My R Designer text:\n' + JSON.stringify(out, null, 1);
    const ta = $('rd-out'); ta.value = text;
    const msg = $('rd-msg'); msg.style.display = 'block';
    try {
      await navigator.clipboard.writeText(text);
      ta.style.display = 'none';
      msg.textContent = 'Copied! Now go to the Claude chat, paste it (Ctrl+V / ⌘+V) and press Enter.';
    } catch (e) {
      ta.style.display = 'block'; ta.focus(); ta.select();
      msg.textContent = 'Your browser blocked automatic copying. The text below is selected: press Ctrl+C (⌘+C), then paste it into the Claude chat and press Enter.';
    }
  };
})();
