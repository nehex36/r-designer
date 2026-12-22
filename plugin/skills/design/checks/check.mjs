#!/usr/bin/env node
// R Designer: one check for a finished page, website or app.
//
//   node check.mjs page.html --kind app|site|product|place|portfolio|software|dashboard [--json]
//
// It runs Taste's look.mjs (overflow, contrast, names, broken files, larger text) and adds what look.mjs does not
// cover: blocked zoom, target and text sizes, keyboard focus, press-only elements, dark mode, reduced motion, glass,
// requests on arrival, and Hebrew or Arabic pages. Trusted local HTML or a loopback address only. It serves the
// page's own folder on 127.0.0.1, starts its own Chrome with a fresh profile and closes both. It changes no file
// except look.mjs's pictures in .taste-skill/look. The page's own scripts can use the network.
// Exit 1: something to fix. 2: could not finish. 0: nothing to fix.
import { spawn } from 'node:child_process';
import { existsSync, realpathSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { startChrome, openTab } from '../guides/taste/scripts/lib/browser.mjs';
import { serveFolder } from '../guides/taste/scripts/lib/serve.mjs';
import { inspectPage } from '../guides/taste/scripts/lib/look-page.mjs';
import * as probe from './probes.mjs';

const KINDS = ['app', 'site', 'product', 'place', 'portfolio', 'software', 'dashboard'];
const usage = 'Use: node check.mjs page.html --kind ' + KINDS.join('|') + ' [--json]';
const stop = (message) => { console.error(message); process.exit(2); };
const pause = ms => new Promise(r => setTimeout(r, ms));

let args;
try { args = parseArgs({ allowPositionals: true, options: { kind: { type: 'string', default: 'app' }, json: { type: 'boolean' }, help: { type: 'boolean' } } }); }
catch (e) { stop(e.message + '\n' + usage); }
if (args.values.help) { console.log(usage); process.exit(0); }
const target = args.positionals[0], kind = args.values.kind;
if (args.positionals.length !== 1 || !KINDS.includes(kind)) stop(usage);

// What the page asks for before anyone has touched it.
const WATCH = `(() => {
  const asked = []; Object.defineProperty(window, '__rdAsked', { value: asked });
  const note = (o, k, name) => { try { const f = o?.[k]; if (typeof f === 'function') o[k] = function (...a) { asked.push(name); return f.apply(this, a); }; } catch {} };
  note(window.Notification, 'requestPermission', 'notifications');
  note(window.Geolocation?.prototype, 'getCurrentPosition', 'location'); note(window.Geolocation?.prototype, 'watchPosition', 'location');
  note(window.MediaDevices?.prototype, 'getUserMedia', 'the camera or microphone');
})()`;

function taste() {
  const script = fileURLToPath(new URL('../guides/taste/scripts/look.mjs', import.meta.url));
  return new Promise(resolve => {
    const child = spawn(process.execPath, [script, target, '--kind', kind === 'app' ? 'dashboard' : kind], { windowsHide: true });
    let text = '';
    child.stdout.on('data', d => { text += d; });
    child.stderr.on('data', d => { text += d; });
    child.on('error', e => resolve({ code: 2, text: e.message }));
    child.on('close', code => resolve({ code: code ?? 2, text }));
  });
}

async function own(url) {
  const browser = startChrome({ args: ['--hide-scrollbars', '--mute-audio', '--window-size=1440,900'] });
  try {
    await browser.ready;
    const visit = async ({ width, height, features = {} }, work) => {
      const { browserContextId } = await browser.call('Target.createBrowserContext');
      const tab = await openTab(browser, browserContextId);
      const mobile = width < 600;
      let loaded;
      const stopListening = browser.on(m => {
        if (m.sessionId !== tab.sessionId) return;
        if (m.method === 'Page.lifecycleEvent' && m.params.name === 'load') loaded = m.params.loaderId;
        if (m.method === 'Page.javascriptDialogOpening') tab.call('Page.handleJavaScriptDialog', { accept: false }).catch(() => {});
      });
      try {
        await tab.call('Page.enable');
        await tab.call('Page.setLifecycleEventsEnabled', { enabled: true });
        await tab.call('Page.addScriptToEvaluateOnNewDocument', { source: WATCH });
        await tab.call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
        await tab.call('Emulation.setTouchEmulationEnabled', { enabled: mobile });
        await tab.call('Emulation.setEmulatedMedia', { features: Object.entries({
          'prefers-color-scheme': 'light', 'prefers-reduced-motion': 'no-preference', ...features }).map(([name, value]) => ({ name, value })) });
        const nav = await tab.call('Page.navigate', { url });
        if (nav.errorText) throw Error('Could not open the page (' + nav.errorText + ').');
        for (const end = Date.now() + 12000; loaded !== nav.loaderId;) {
          if (Date.now() > end) throw Error('The page did not finish loading in 12 seconds.');
          await pause(40);
        }
        const { executionContextId } = await tab.call('Page.createIsolatedWorld', { frameId: nav.frameId, worldName: 'rd.check' });
        const run = (fn, arg) => tab.evaluate(fn, arg, executionContextId);
        await run(async function settle() { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]); await new Promise(r => setTimeout(r, 900)); });
        await run(probe.setup);
        return await work({ tab, run, executionContextId });
      } finally {
        stopListening();
        await browser.call('Target.disposeBrowserContext', { browserContextId }).catch(() => {});
      }
    };
    const contrastOf = run => run(inspectPage, { width: 390, kind: 'dashboard' }).then(v => v.findings.filter(f => f.code === 'contrast'));
    // Handles to a list kept in the page, for questions only the browser can answer.
    const handles = async (tab, executionContextId, expression) => {
      const { result } = await tab.call('Runtime.evaluate', { expression, contextId: executionContextId });
      const { result: props } = await tab.call('Runtime.getProperties', { objectId: result.objectId, ownProperties: true });
      return props.filter(p => /^\d+$/.test(p.name)).map(p => p.value.objectId);
    };

    const views = [
      visit({ width: 390, height: 844 }, async ({ tab, run, executionContextId }) => {
        const findings = [];
        const { result } = await tab.call('Runtime.evaluate', { expression: '[...new Set(window.__rdAsked || [])]', returnByValue: true });
        for (const name of result.value || []) findings.push({ level: 'fix', code: 'asks-early', where: 'page', what: 'Asks for ' + name + ' on arrival. Ask when the user presses the thing that needs it.' });
        const light = { ground: await run(probe.ground), contrast: await contrastOf(run) };
        const rtl = await run(probe.rightToLeft);
        findings.push(...rtl.findings);
        if (rtl.faces?.length) {
          await tab.call('DOM.enable'); await tab.call('CSS.enable'); await tab.call('DOM.getDocument');
          const nodes = await handles(tab, executionContextId, 'rdFaces.map(f => f.el)');
          for (const [i, face] of rtl.faces.entries()) {
            const { nodeId } = await tab.call('DOM.requestNode', { objectId: nodes[i] });
            const { fonts } = await tab.call('CSS.getPlatformFontsForNode', { nodeId });
            const asked = f => f.isCustomFont || f.familyName.toLowerCase().startsWith(face.first.toLowerCase());
            const other = fonts.filter(f => !asked(f)).sort((a, b) => b.glyphCount - a.glyphCount);
            if (other.reduce((n, f) => n + f.glyphCount, 0) >= face.letters * .8)
              findings.push({ level: 'fix', code: 'rtl-font', where: face.where, what: '“' + face.first + '” did not draw these letters; “' + other[0].familyName + '” did. Choose a font with Hebrew or Arabic, or check that it loads.' });
          }
        }
        await tab.call('Runtime.evaluate', { expression: 'globalThis.rdPressable = (' + probe.pressable + ')(); 0', contextId: executionContextId });
        const nodes = await handles(tab, executionContextId, 'rdPressable');
        // The page's own listeners show only on its own handle to the element, not on the isolated one.
        const heard = await Promise.all(nodes.map(async isolated => {
          const { node } = await tab.call('DOM.describeNode', { objectId: isolated });
          const { object } = await tab.call('DOM.resolveNode', { backendNodeId: node.backendNodeId });
          const { listeners } = await tab.call('DOMDebugger.getEventListeners', { objectId: object.objectId });
          return listeners.some(l => l.type === 'click');
        }));
        findings.push(...await run(probe.describePressable, heard.flatMap((yes, i) => yes ? [i] : [])));
        findings.push(...await run(probe.phone));
        return { findings, light };
      }),
      visit({ width: 390, height: 844, features: { 'prefers-color-scheme': 'dark' } }, async ({ run }) =>
        ({ dark: { ground: await run(probe.ground), contrast: await contrastOf(run) } })),
      visit({ width: 390, height: 844, features: { 'prefers-reduced-motion': 'reduce' } }, async ({ run }) =>
        ({ findings: await run(probe.stillMoving) })),
      visit({ width: 1440, height: 900 }, async ({ tab, run }) => {
        const findings = [], total = await run(probe.restingLooks);
        let reached = 0;
        for (let i = 0; i < Math.min(60, total + 2); i++) {
          for (const type of ['rawKeyDown', 'keyUp']) await tab.call('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
          const at = await run(probe.focusedLook);
          if (at.end) break;
          reached++;
          if (at.hidden) findings.push({ level: 'fix', code: 'focus', where: at.where, what: 'Nothing shows that the keyboard is here. Add a :focus-visible style.' });
        }
        if (total && !reached) findings.push({ level: 'fix', code: 'focus', where: 'page', what: 'Tab reaches nothing on the page.' });
        return { findings };
      })
    ];
    const done = await Promise.all(views);
    const findings = done.flatMap(v => v.findings || []);
    const light = done[0].light, dark = done[1].dark;
    if (dark.ground !== light.ground)
      for (const f of dark.contrast)
        if (!light.contrast.some(g => g.where === f.where)) findings.push({ ...f, code: 'dark-contrast', what: 'In dark mode: ' + f.what });
    return findings;
  } finally { await browser.close(); }
}

const web = /^[a-z][\w+.-]*:\/\//i.test(target);
let server, url;
if (web) {
  const u = new URL(target);
  if (!['http:', 'https:'].includes(u.protocol) || !['localhost', '127.0.0.1', '[::1]'].includes(u.hostname)) stop('Use a local file or a localhost address.');
  url = u.href;
} else {
  const file = path.resolve(target);
  if (!/\.html?$/i.test(file) || !existsSync(file) || !statSync(file).isFile()) stop('Give a built .html file or a localhost address.');
  const folder = realpathSync(path.dirname(file));
  if (folder === path.parse(folder).root) stop('Put the page in a folder of its own first: this would serve the whole drive.');
  server = await serveFolder(path.dirname(file), { from: 5480, to: 5499, page: file });
  url = server.url(file);
}

// look.mjs stops itself after 120 seconds. Wait for it, so that it closes its own browser.
const guard = setTimeout(() => stop('The check did not finish in 130 seconds.'), 130000);
const [ownRun, lookRun] = await Promise.allSettled([own(url), taste()]);
clearTimeout(guard);
await server?.close();
if (ownRun.status === 'rejected') stop('The check could not finish: ' + ownRun.reason.message);
const mine = ownRun.value, look = lookRun.value;

const groups = new Map();
for (const f of mine) {
  const g = groups.get(f.code) || { level: f.level, code: f.code, what: f.what, where: [], count: 0 };
  if (f.level === 'fix' && g.level !== 'fix') { g.level = 'fix'; g.what = f.what; g.where = []; }
  g.count++;
  if (!g.where.includes(f.where) && g.where.length < 4) g.where.push(f.where);
  groups.set(f.code, g);
}
const list = [...groups.values()].sort((a, b) => (a.level === 'fix' ? 0 : 1) - (b.level === 'fix' ? 0 : 1));
// target replaces Taste's touch, which only looks under 24px.
const lines = look.text.split(/\r?\n/).filter(l => l.trim() && !/^REVIEW touch /.test(l) && !/^No findings/.test(l));
const code = look.code === 2 ? 2 : look.code === 1 || list.some(g => g.level === 'fix') ? 1 : 0;
if (args.values.json) console.log(JSON.stringify({ format: 'rd-check/1', kind, findings: list, look: { code: look.code, lines } }, null, 1));
else {
  console.log(lines.join('\n'));
  for (const g of list) console.log(`${g.level.toUpperCase()} ${g.code}${g.count > 1 ? ' ×' + g.count : ''} ${g.where.join(', ')} — ${g.what}`);
  if (!list.length && lines.length < 2) console.log('Nothing found in these samples.');
  console.log('Not checked here: undo, empty and full states, very long text, and whether the job is easy. Try those by hand.');
}
process.exit(code);
