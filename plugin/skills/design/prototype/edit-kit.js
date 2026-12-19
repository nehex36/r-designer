/* R Designer edit kit: turns a page's placeholders into fields you can type into.
   Mark each placeholder in the page like this:
     <span data-ph="hero.title" data-ph-label="Headline">[Headline]</span>
   Paste this whole file into one script element at the end of the page's body,
   with id="rd-edit-kit" (so it can be removed at the finish). Never write a closing
   script tag inside this file: it would end the script early. The bar at the bottom copies every field as one block to paste back into Claude.
   No network use; edits are kept in this browser (localStorage) until the page is rebuilt. */
(() => {
  const fields = [...document.querySelectorAll('[data-ph]')];
  if (!fields.length) return;
  const store = 'rd-edit:' + location.pathname;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(store) || '{}'); } catch (e) {}

  const css = document.createElement('style');
  css.textContent = `
    [data-ph]{outline:2px dashed rgba(31,79,216,.55);outline-offset:3px;border-radius:3px;cursor:text;min-width:2ch;display:inline-block}
    [data-ph]:focus{outline:2px solid #1f4fd8;background:rgba(31,79,216,.06)}
    [data-ph].rd-done{outline-color:rgba(26,143,60,.6)}
    #rd-bar{position:fixed;z-index:2147483647;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:10px;align-items:center;
      background:#111;color:#fff;padding:10px 12px 10px 16px;border-radius:12px;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:calc(100vw - 24px)}
    #rd-bar button{font:inherit;font-weight:600;border:0;border-radius:8px;padding:8px 12px;cursor:pointer;background:#fff;color:#111}
    #rd-bar button:focus-visible{outline:3px solid #8fb0ff;outline-offset:2px}
    #rd-out{position:fixed;z-index:2147483647;inset:auto 12px 76px 12px;max-width:640px;margin:auto;height:180px;font:12px ui-monospace,Consolas,monospace;padding:10px;border-radius:10px;border:1px solid #ccc;display:none}`;
  document.head.appendChild(css);

  const original = new Map();
  fields.forEach(el => {
    original.set(el, el.textContent.trim());
    const key = el.dataset.ph;
    if (saved[key] != null) el.textContent = saved[key];
    el.contentEditable = 'plaintext-only';
    if (el.contentEditable !== 'plaintext-only') el.contentEditable = 'true';
    el.spellcheck = true;
    el.setAttribute('role', 'textbox');
    el.setAttribute('aria-label', el.dataset.phLabel || key);
    el.title = 'Click and type: ' + (el.dataset.phLabel || key);
    // Links and buttons that hold a field must not navigate or submit while editing.
    const host = el.closest('a,button');
    if (host) host.addEventListener('click', e => e.preventDefault());
  });

  const bar = document.createElement('div'); bar.id = 'rd-bar';
  const count = document.createElement('span');
  const copy = document.createElement('button'); copy.type = 'button'; copy.textContent = 'Done editing — copy my text';
  const out = document.createElement('textarea'); out.id = 'rd-out'; out.readOnly = true; out.setAttribute('aria-label', 'Your text, to paste into Claude');
  bar.append(count, copy); document.body.append(out, bar);

  const values = () => {
    const v = {};
    fields.forEach(el => { v[el.dataset.ph] = el.textContent.replace(/\s+/g, ' ').trim(); });
    return v;
  };
  const update = () => {
    const v = values();
    let done = 0;
    fields.forEach(el => {
      const changed = v[el.dataset.ph] && v[el.dataset.ph] !== original.get(el);
      el.classList.toggle('rd-done', !!changed); if (changed) done++;
    });
    count.textContent = `${done} of ${fields.length} filled`;
    try { localStorage.setItem(store, JSON.stringify(v)); } catch (e) {}
  };
  fields.forEach(el => el.addEventListener('input', update));
  update();

  copy.onclick = async () => {
    const text = 'My R Designer text:\n' + JSON.stringify(values(), null, 1);
    out.value = text;
    try { await navigator.clipboard.writeText(text); copy.textContent = 'Copied ✓ — paste it into Claude'; }
    catch (e) { out.style.display = 'block'; out.focus(); out.select(); copy.textContent = 'Copy the text below'; }
    setTimeout(() => { copy.textContent = 'Done editing — copy my text'; }, 2500);
  };
})();
