// Finds a photo for every recommended hotel in js/data.js and writes js/hotel-images.js.
//   node tools/build-hotel-images.mjs
// 1) Wikimedia Commons photo whose file name matches the hotel's distinctive name words
// 2) otherwise a photo of the hotel's destination (marked generic)
// Override any hotel with `img: 'https://...'` in data.js (e.g. a photo from the hotel / Agoda partner feed).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/data.js'), 'utf8') + '\n;globalThis.__d={DESTS};', ctx);
const { DESTS } = ctx.__d;

const UA = 'vietnam-travel-guide-build/1.0 (static site image resolver)';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function get(url) {
  for (let i = 0; i < 8; i++) {
    const text = await (await fetch(url, { headers: { 'User-Agent': UA } })).text();
    try { const j = JSON.parse(text); await sleep(1200); return j; } catch { await sleep(15000 * (i + 1)); }
  }
  return {};
}

const STOP = new Set(['hotel', 'hotels', 'resort', 'resorts', 'spa', 'the', 'and', 'by', 'of', 'at', 'de', 'la', 'le', 'boutique',
  'premium', 'classic', 'hostel', 'cruise', 'cruises', 'villa', 'villas', 'beach', 'house', 'inn', 'grand', 'mgallery', 'legend',
  'hanoi', 'saigon', 'danang', 'da', 'nang', 'hoi', 'an', 'hue', 'sapa', 'nha', 'trang', 'dalat', 'phu', 'quoc', 'ha', 'long',
  'halong', 'can', 'tho', 'ninh', 'binh', 'cat', 'ba', 'phong', 'nha', 'giang', 'bay', 'island', 'lake', 'river', 'centre', 'central']);
const tokens = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
  .split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w));

async function commons(q, n = 8) {
  const j = await get('https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2'
    + `&generator=search&gsrnamespace=6&gsrlimit=${n}&prop=imageinfo&iiprop=url&iiurlwidth=800&gsrsearch=`
    + encodeURIComponent(q + ' filetype:bitmap'));
  return (j.query && j.query.pages || []).sort((a, b) => a.index - b.index)
    .filter(p => p.imageinfo).map(p => ({ title: p.title, url: p.imageinfo[0].thumburl }));
}

const out = {}, report = [];
for (const d of DESTS) {
  const generic = await commons(`${d.en} Vietnam hotel`, 12);
  let gi = 0;
  for (const h of d.hotels) {
    const key = `${d.id}|${h.n}`;
    if (h.img) { out[key] = { src: h.img }; continue; }
    const want = tokens(h.n);
    let hit = null;
    if (want.length) {
      const res = await commons(h.n);
      hit = res.find(r => { const t = tokens(r.title); return want.every(w => t.includes(w)); })
         || (want.length > 1 && res.find(r => { const t = tokens(r.title); return want.filter(w => t.includes(w)).length >= 2; }));
    }
    if (hit) { out[key] = { src: hit.url }; report.push(`✔ ${h.n}  ←  ${hit.title}`); continue; }
    const g = generic[gi++ % Math.max(generic.length, 1)];
    if (g) { out[key] = { src: g.url, generic: true }; report.push(`~ ${h.n}  (destination photo: ${g.title})`); }
    else report.push(`✘ ${h.n}`);
  }
}

fs.writeFileSync(path.join(root, 'js/hotel-images.js'),
  '// נוצר אוטומטית ע"י tools/build-hotel-images.mjs — להחלפת תמונה: שדה img במלון ב-data.js\n'
  + 'const HOTEL_IMG = ' + JSON.stringify(out, null, 1) + ';\n');
console.log(report.join('\n'));
