// Resolves an image for every destination, attraction and dish in js/data.js
// and writes js/images.js. Run again after adding/changing content:
//   node tools/build-images.mjs
// Order: Wikipedia lead image (by `wiki` title) → Wikipedia summary → Wikimedia Commons search.
// Override any image by adding `img: 'https://...'` to the item in data.js.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(root, 'js/data.js'), 'utf8');
const ctx = {};
vm.runInNewContext(src + '\n;globalThis.__d={DESTS,DISHES};', ctx);
const { DESTS, DISHES } = ctx.__d;

const UA = 'vietnam-travel-guide-build/1.0 (static site image resolver)';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function get(url) {
  for (let i = 0; i < 8; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    const text = await res.text();
    try { const j = JSON.parse(text); await sleep(1200); return j; }
    catch { await sleep(15000 * (i + 1)); }
  }
  throw new Error('failed: ' + url);
}

async function pageImages(titles, size) {
  const out = {};
  const list = [...new Set(titles)];
  for (let i = 0; i < list.length; i += 40) {
    const batch = list.slice(i, i + 40);
    const j = await get('https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1'
      + `&prop=pageimages&piprop=thumbnail&pithumbsize=${size}&titles=` + encodeURIComponent(batch.join('|')));
    const map = Object.fromEntries(batch.map(t => [t, t]));
    for (const n of j.query.normalized || []) for (const k in map) if (map[k] === n.from) map[k] = n.to;
    for (const r of j.query.redirects || []) for (const k in map) if (map[k] === r.from) map[k] = r.to;
    const byTitle = {};
    for (const p of j.query.pages) if (p.thumbnail) byTitle[p.title] = p.thumbnail.source;
    for (const t of batch) if (byTitle[map[t]]) out[t] = byTitle[map[t]];
  }
  return out;
}

async function summary(title) {
  try {
    const j = await get('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title.replace(/ /g, '_')));
    return j.thumbnail ? j.thumbnail.source.replace(/\/\d+px-/, '/800px-') : null;
  } catch { return null; }
}

async function commons(q, size) {
  try {
    const j = await get('https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2'
      + '&generator=search&gsrnamespace=6&gsrlimit=1&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap')
      + `&prop=imageinfo&iiprop=url&iiurlwidth=${size}`);
    const p = j.query && j.query.pages && j.query.pages[0];
    return p && p.imageinfo ? p.imageinfo[0].thumburl : null;
  } catch { return null; }
}

// items: [key, wikiTitle, commonsQuery]
const items = [];
for (const d of DESTS) {
  for (const a of d.attractions) items.push([`${d.id}|${a.n}`, a.wiki, `${a.n} ${d.en}`, a.img]);
}
for (const x of DISHES) items.push([`dish|${x.wiki}`, x.wiki, x.wiki + ' food', x.img]);

const IMG = {};
const pi = await pageImages(items.map(i => i[1]), 800);
const unresolved = [];
for (const [key, wiki, q, own] of items) {
  if (own) { IMG[key] = own; continue; }
  // Generic page used as fallback for many items → prefer a specific Commons photo first
  const generic = items.filter(i => i[1] === wiki).length > 1;
  let url = generic ? null : pi[wiki];
  if (!url && !generic) url = await summary(wiki);
  if (!url) url = await commons(q, 800);
  if (!url) url = pi[wiki] || await summary(wiki);
  if (url) IMG[key] = url; else unresolved.push(key);
}

const HERO = {};
const ph = await pageImages(DESTS.map(d => d.wiki), 1920);
for (const d of DESTS) {
  HERO[d.id] = d.hero || ph[d.wiki] || await commons(d.en + ' Vietnam landscape', 1920) || IMG[`${d.id}|${d.attractions[0].n}`];
}

fs.writeFileSync(path.join(root, 'js/images.js'),
  '// נוצר אוטומטית ע"י tools/build-images.mjs — לא לערוך ידנית (להחלפת תמונה: שדה img ב-data.js)\n'
  + 'const IMG = ' + JSON.stringify(IMG, null, 1) + ';\n'
  + 'const HERO = ' + JSON.stringify(HERO, null, 1) + ';\n');
console.log(`images: ${Object.keys(IMG).length}/${items.length}, heroes: ${Object.values(HERO).filter(Boolean).length}/${DESTS.length}`);
console.log('unresolved:', unresolved.length ? unresolved.join(' | ') : 'none');
