// Finds a photo for every recommended restaurant and writes js/food-images.js.
//   node tools/build-food-images.mjs
// 1) A Wikimedia Commons photo of the restaurant itself (file name must match its distinctive name words)
// 2) otherwise a photo of the dish the restaurant is known for (marked dish: true)
// Override any restaurant with `img: 'https://...'` in data.js.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/data.js'), 'utf8') + '\n;globalThis.__d={DESTS};', ctx);
const { DESTS } = ctx.__d;

// The dish each restaurant is known for (English Wikipedia title, or a Commons search phrase)
const DISH = {
  'Bún Chả Hương Liên': 'Bún chả', 'Phở Gia Truyền Bát Đàn': 'Phở', 'Chả Cá Thăng Long': 'Chả cá Lã Vọng',
  'Café Giảng': 'Egg coffee', 'Bánh Mì 25': 'Bánh mì', 'Xôi Yến': 'Xôi', 'Quán Ăn Ngon': 'Bánh cuốn',
  'Buddha Belly Cat Ba': 'Vietnamese vegetarian food', 'Hồng Hạnh Restaurant Hạ Long': 'Vietnamese seafood',
  'Cat Ba seafood street': 'Cat Ba seafood', "Chookie's Beer Garden Tam Coc": 'Bia hơi',
  'Family Restaurant Tam Coc': 'Cơm Việt Nam', 'Bamboo Restaurant Tam Coc': 'Ninh Binh goat meat',
  'Hill Station Signature Restaurant Sapa': 'Sapa salmon hotpot', 'Little Sapa Restaurant': 'Gỏi cuốn',
  'Good Morning Vietnam Restaurant Sapa': 'Chả giò', 'Moment Romantic Restaurant Sapa': 'Vietnamese hot pot',
  'Thắng cố (local stew)': 'Thắng cố', 'Bánh cuốn trứng Hà Giang': 'Bánh cuốn', 'Cháo ấu tẩu Hà Giang': 'Cháo',
  'Bamboo Café Phong Nha': 'Sinh tố', 'The Pub with Cold Beer': 'Vietnamese grilled chicken',
  'Phong Nha Coffee Station': 'Vietnamese iced coffee', 'Bún Bò Huế O Phượng': 'Bún bò Huế',
  'Hanh Restaurant Hue': 'Bánh bèo', 'Madam Thu Restaurant': 'Bánh khoái', 'Les Jardins de La Carambole': 'Hue cuisine',
  "Nina's Café Hue": 'Cơm hến', 'Bánh Xèo Bà Dưỡng': 'Bánh xèo', 'Mì Quảng 1A': 'Mì Quảng',
  'Hải Sản Bé Mặn': 'Da Nang seafood', 'Madame Lân': 'Bánh tráng cuốn thịt heo', 'Nén Danang': 'Vietnamese cuisine',
  'Bánh Mì Phượng': 'Bánh mì Phượng', 'Madam Khanh - The Banh Mi Queen': 'Bánh mì Hội An',
  'Morning Glory Restaurant Hoi An': 'Rau muống xào tỏi', 'Bale Well Restaurant': 'Bánh xèo Hội An',
  'Miss Ly Cafeteria': 'Cao lầu', 'White Rose Restaurant Hoi An': 'Bánh vạc', 'Mango Mango Hoi An': 'Mango',
  'Nem Nướng Đặng Văn Quyên': 'Nem nướng', 'Lanterns Restaurant Nha Trang': 'Gỏi cuốn tôm',
  'Louisiane Brewhouse': 'Beer glass', 'Bún Chả Cá Nguyên Loan': 'Bún chả cá', 'Bánh Căn Nhà Chung': 'Bánh căn',
  'Góc Hà Thành': 'Lẩu', 'An Cafe Dalat': 'Cà phê sữa đá', 'Bánh Tráng Nướng Dì Đinh': 'Bánh tráng nướng',
  'Windmills Coffee Dalat': 'Vietnamese coffee', 'Bánh Mì Huỳnh Hoa': 'Bánh mì Huỳnh Hoa', 'Phở Hòa Pasteur': 'Phở bò',
  'Cục Gạch Quán': 'Canh chua', 'Bếp Mẹ Ỉn': 'Vietnamese street food', 'Ốc Đào': 'Ốc Sài Gòn',
  'Secret Garden Restaurant Saigon': 'Cơm tấm', 'Propaganda Bistro': 'Bò lá lốt', 'Lẩu Mắm Dạ Lý': 'Lẩu mắm',
  'Sao Hôm Restaurant Cần Thơ': 'Cá lóc nướng trui', 'Hủ Tiếu Cái Răng': 'Hủ tiếu',
  'Xin Chào Seafood Restaurant Phu Quoc': 'Phu Quoc seafood', 'Crab House Phu Quoc': 'Ghẹ Phú Quốc',
  'Ra Khơi Phu Quoc': 'Gỏi cá trích', 'Bún Kèn Phú Quốc': 'Bún kèn',
};

const UA = 'vietnam-travel-guide-build/1.0 (static site image resolver)';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function get(url) {
  for (let i = 0; i < 8; i++) {
    const text = await (await fetch(url, { headers: { 'User-Agent': UA } })).text();
    try { const j = JSON.parse(text); await sleep(1200); return j; } catch { await sleep(15000 * (i + 1)); }
  }
  return {};
}
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
const STOP = new Set(['restaurant', 'cafe', 'cafeteria', 'the', 'and', 'quan', 'house', 'street', 'local', 'bistro',
  'hanoi', 'saigon', 'danang', 'hoi', 'hue', 'sapa', 'nha', 'trang', 'dalat', 'phu', 'quoc', 'long', 'can', 'tho',
  'cat', 'tam', 'coc', 'phong', 'giang', 'seafood', 'coffee', 'station', 'family', 'good', 'morning', 'vietnam']);
const tokens = (s) => norm(s).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w));

async function commons(q, n = 8) {
  const j = await get('https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2'
    + `&generator=search&gsrnamespace=6&gsrlimit=${n}&prop=imageinfo&iiprop=url&iiurlwidth=800&gsrsearch=`
    + encodeURIComponent(q + ' filetype:bitmap'));
  return (j.query && j.query.pages || []).sort((a, b) => a.index - b.index)
    .filter(p => p.imageinfo).map(p => ({ title: p.title, url: p.imageinfo[0].thumburl }));
}
async function wikiImage(title) {
  const j = await get('https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1'
    + '&prop=pageimages&piprop=thumbnail|name&pithumbsize=800&titles=' + encodeURIComponent(title));
  const p = j.query && j.query.pages && j.query.pages[0];
  return p && p.thumbnail ? { title: 'File:' + p.pageimage, url: p.thumbnail.source } : null;
}

const out = {}, report = [], used = new Set();
for (const d of DESTS) {
  for (const f of d.food) {
    const key = `${d.id}|${f.n}`;
    if (f.img) { out[key] = { src: f.img }; continue; }
    // 1) the restaurant itself
    const want = tokens(f.n);
    if (want.length >= 2) {
      const hit = (await commons(f.n)).find(r => { const t = tokens(r.title); return want.every(w => t.includes(w)); });
      if (hit) { out[key] = { src: hit.url, own: true, file: hit.title }; used.add(hit.url); report.push(`✔ OWN  ${f.n} ← ${hit.title}`); continue; }
    }
    // 2) the dish — prefer a picture not already used on the site
    const dish = DISH[f.n] || f.dish;
    const cands = [await wikiImage(dish), ...(await commons(dish, 6))].filter(Boolean);
    const pick = cands.find(c => !used.has(c.url)) || cands[0];
    if (pick) { out[key] = { src: pick.url, dish: true, file: pick.title }; used.add(pick.url); report.push(`~ DISH ${f.n} [${dish}] ← ${pick.title}`); }
    else report.push(`✘ ${f.n} [${dish}]`);
  }
}
fs.writeFileSync(path.join(root, 'js/food-images.js'),
  '// נוצר ע"י tools/build-food-images.mjs — להחלפת תמונה: שדה img במסעדה ב-data.js\n'
  + 'const FOOD_IMG = ' + JSON.stringify(out, null, 1) + ';\n');
console.log(report.join('\n'));
