#!/usr/bin/env node
// R Designer: suggest the best-fitting choices from one catalogue for a pop-up question,
// and say how a pick is used. `node fit.mjs --list` prints every catalogue with its question.
// Offline; reads catalogue.json next to this file; prints one line per suggestion.
//
//   node fit.mjs <catalogue> [--kind site] [--words "warm bakery dark"] [--media photo] [--top 3] [--not id,id] [--only id,id] [--lang he]
// --lang he offers only choices that have Hebrew letters (catalogue: fonts). Without it those are left out.
// --only limits the choice to the given IDs (for layouts: the IDs style.mjs <kind> "<brief>" --all allows).
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { kind: { type: 'string' }, words: { type: 'string' }, media: { type: 'string' }, top: { type: 'string' }, not: { type: 'string' }, only: { type: 'string' }, lang: { type: 'string' }, list: { type: 'boolean' } },
});
const cat = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'catalogue.json'), 'utf8'));
if (values.list) {
  for (const [k, c] of Object.entries(cat)) console.log(`${k} (${c.items.length}): ${c.question}`);
  process.exit(0);
}
const entry = cat[positionals[0]];
if (!entry) {
  console.error('Use one of: ' + Object.keys(cat).join(', '));
  process.exit(1);
}
const lang = (values.lang || '').toLowerCase().slice(0, 2).replace('iw', 'he');
const known = new Set(entry.items.flatMap(x => x.langs || []));
if (lang && known.size && !known.has(lang) && lang !== 'en') {
  console.error(`No ${positionals[0]} listed for "${lang}". Languages listed here: ${[...known].join(', ')}. For another script, choose a family whose Google Fonts page names it, and check it with checks/check.mjs.`);
  if (/^(ar|fa|ur|ru|uk|bg|el|zh|ja|ko|hi|th)$/.test(lang)) process.exit(1);
}
const list = known.size ? entry.items.filter(x => known.has(lang) ? x.langs?.includes(lang) : !x.langs) : entry.items;
console.log(`# ${entry.title}: ${entry.question}  Use a pick: ${entry.use}`);
const top = Math.max(1, Math.min(20, Number(values.top || 3)));
const skip = new Set((values.not || '').split(',').filter(Boolean));
const only = values.only ? new Set(values.only.split(',').map(s => s.trim()).filter(Boolean)) : null;
const stem = w => w.length > 4 ? w.replace(/(ies|es|s|y)$/, '') : w;
const words = (values.words || '').toLowerCase().split(/[^a-z0-9-]+/).filter(w => w.length > 2).map(stem);
const low = x => String(x || '').toLowerCase();

const scored = list.filter(x => !skip.has(x.id) && (!only || only.has(x.id))).map(x => {
  let score = 0;
  const why = [];
  if (values.kind && (x.kinds || []).map(low).includes(low(values.kind))) { score += 3; why.push(values.kind); }
  if (values.media && (x.media || []).includes(values.media)) { score += 2; why.push('images: ' + values.media); }
  const tags = (x.tags || []).map(low).join(' ') + ' ' + low(x.group);
  const text = [x.id, x.label, x.detail, x.display, x.text, ...(x.kinds || [])].map(low).join(' ');
  for (const w of words) {
    if (tags.includes(w)) { score += 2; why.push(w); }
    else if (text.includes(w)) { score += 1; why.push(w); }
  }
  return { x, score, why };
}).sort((a, b) => b.score - a.score || a.x.id.localeCompare(b.x.id));

for (const { x, why } of scored.slice(0, top)) {
  const extra = positionals[0] === 'fonts' ? ` [headings ${x.display}, text ${x.text || x.display}]` : '';
  console.log(`${x.id} — ${x.label || ''}${extra}${why.length ? ` (fits: ${[...new Set(why)].join(', ')})` : ''}`);
}
