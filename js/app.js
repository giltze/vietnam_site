// ═══════════ וייטנאם — המדריך המלא · לוגיקת האתר ═══════════
const $app = document.getElementById('app');
const IMGS = typeof IMG !== 'undefined' ? IMG : {};
const HEROS = typeof HERO !== 'undefined' ? HERO : {};
const MONTHS = ['ינו׳', 'פבר׳', 'מרץ', 'אפר׳', 'מאי', 'יוני', 'יולי', 'אוג׳', 'ספט׳', 'אוק׳', 'נוב׳', 'דצמ׳'];
const MONTHS_FULL = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
const REGIONS = { north: 'צפון וייטנאם', center: 'מרכז וייטנאם', south: 'דרום וייטנאם' };
const TIERS = { 1: '💰 תקציבי', 2: '💰💰 בינוני', 3: '💎 יוקרה' };
const totalAttr = DESTS.reduce((s, d) => s + d.attractions.length, 0);

const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const maps = (name, city) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${city}, Vietnam`)}`;
const agodaCity = (d) => `https://www.agoda.com/city/${AGODA_CITY[d.id]}.html?cid=${SITE.agodaCid}`;
const agodaHotel = (d, h) => h.agoda || agodaCity(d);
const attrImg = (d, a) => a.img || IMGS[`${d.id}|${a.n}`] || '';
const heroImg = (d) => d.hero || HEROS[d.id] || attrImg(d, d.attractions[0]);
const cardImg = (d) => heroImg(d).replace(/\/\d{4}px-/, '/800px-');
const chapNo = (d) => DESTS.indexOf(d) + 1;
const FIMG = typeof FOOD_IMG !== 'undefined' ? FOOD_IMG : {};
// no photo of the place itself → a scenic photo of the destination, rotated so cards differ
function sceneImg(d, i) {
  const pool = d.attractions.map(a => attrImg(d, a)).filter(Boolean);
  return pool.length ? { src: pool[(i * 3 + 1) % pool.length], generic: true } : null;
}
const sceneNote = (d) => `<span class="h-note">📍 נוף מ${esc({ halong: 'הא לונג', saigon: 'סייגון', mekong: 'המקונג' }[d.id] || d.name)}</span>`;
function foodImgHtml(d, f) {
  const x = f.img ? { src: f.img } : FIMG[`${d.id}|${f.n}`] || sceneImg(d, d.food.indexOf(f) + 2);
  if (!x) return '<span class="fallback">🍜</span>';
  return '<span class="fallback">🍜</span>' + img(x.src, f.n, 'style="position:relative"')
    + (x.dish ? `<span class="h-note">🍜 המנה: ${esc(f.dish)}</span>` : x.generic ? sceneNote(d) : '');
}
const HIMG = typeof HOTEL_IMG !== 'undefined' ? HOTEL_IMG : {};
function hotelImgHtml(d, h) {
  const x = h.img ? { src: h.img } : HIMG[`${d.id}|${h.n}`] || sceneImg(d, d.hotels.indexOf(h));
  if (!x) return '<span class="fallback">🏨</span>';
  return '<span class="fallback">🏨</span>' + img(x.src, h.n, 'style="position:relative"') + (x.generic ? sceneNote(d) : '');
}
const img = (src, alt, extra = '') => src
  ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()" ${extra}>`
  : '';

// ─────────────────────────── HOME ───────────────────────────
function renderHome(scrollTo) {
  const now = new Date().getMonth();
  const byRegion = Object.keys(REGIONS).map(r => ({ r, list: DESTS.filter(d => d.region === r) }));

  $app.innerHTML = `
  <section class="hero">
    ${img(HEROS.halong || '', 'מפרץ הא לונג', 'loading="eager" fetchpriority="high"')}
    <div class="wrap fade-in">
      <span class="eyebrow">🏮 מדריך מאת ${esc(SITE.blogger)} · בלוגר טיולים</span>
      <h1>ויאטנם<br><em>המדריך המלא</em></h1>
      <p class="lead">${DESTS.length} יעדים, ${totalAttr} אטרקציות, המסעדות והמלונות שאני באמת ממליץ עליהם — ודרכי הגעה ועונות לכל יעד. מהרי הצפון ועד חופי פו קוק.</p>
      <div class="cta-row">
        <a class="btn btn-red" href="#/toc">לכל היעדים ←</a>
        <a class="btn btn-ghost" href="#/routes">מסלולים מוכנים</a>
      </div>
    </div>
  </section>

  <div class="wrap facts">
    <div class="facts-grid">
      ${QUICK.map(([ic, b, s]) => `<div class="fact"><div class="ic">${ic}</div><b>${b}</b><span>${s}</span></div>`).join('')}
    </div>
  </div>

  <div class="wrap">
    <section class="block" id="about">
      <div class="about">
        <div class="photo">🧭</div>
        <div>
          <h2>היי, אני ${esc(SITE.blogger)} — וזה המדריך שהייתי רוצה לקבל לפני הטיול הראשון שלי.</h2>
          <p>חרשתי את וייטנאם מצפון לדרום: ישנתי על ספינות בהא לונג, רכבתי על אופנוע בלופ של הא ג׳יאנג, אכלתי פו ברחוב בשש בבוקר והזמנתי חליפה בהוי אן. כל מה שלמדתי — האטרקציות ששוות, המלכודות שכדאי לדלג עליהן, איפה אוכלים ואיפה ישנים — מסודר כאן יעד אחרי יעד.</p>
          <p>בכל יעד תמצאו את הטיפ האישי שלי, מפות לכל מקום, ודרכי הגעה מדויקות.</p>
          <div class="badges">
            <span class="badge">📍 ${DESTS.length} יעדים</span>
            <span class="badge">📸 ${totalAttr} אטרקציות</span>
            <span class="badge">🍜 ${DESTS.reduce((s, d) => s + d.food.length, 0)} המלצות אוכל</span>
            <span class="badge">🏨 ${DESTS.reduce((s, d) => s + d.hotels.length, 0)} מלונות</span>
          </div>
        </div>
      </div>
    </section>

    <section class="block" id="toc">
      <div class="sec-head">
        <div>
          <div class="num">יעדים</div>
          <h2>כל היעדים — מצפון לדרום</h2>
          <p>היעדים מסודרים לפי המסלול הטבעי של הטיול, מהאנוי ועד פו קוק. לחצו על יעד לכל המידע.</p>
        </div>
        <div class="search" style="flex:1;min-width:260px">
          <input id="q" type="search" placeholder="חפשו אטרקציה, מסעדה או מלון…" autocomplete="off" />
          <div class="results" id="results"></div>
        </div>
      </div>
      ${byRegion.map(({ r, list }) => `
        <div class="toc-region">
          <h3>${REGIONS[r]}</h3>
          <div class="toc-grid">
            ${list.map(d => `
              <a class="chap" href="#/d/${d.id}">
                ${img(cardImg(d), d.name)}
                <span class="meta">${d.attractions.length} אטרקציות · ${esc(d.days)}</span>
                <div class="inner">
                  <div class="n">יעד ${chapNo(d)}</div>
                  <h4>${esc(d.name)}</h4>
                  <p>${esc(d.tagline)}</p>
                </div>
              </a>`).join('')}
          </div>
        </div>`).join('')}
      <div class="toc-region">
        <h3>מידע שימושי</h3>
        <div class="guide-links">
          <a class="glink" href="#/seasons"><span class="ic">🌦️</span><span>מתי לטוס<small>עונות לפי אזור וחודש</small></span></a>
          <a class="glink" href="#/routes"><span class="ic">🗺️</span><span>מסלולים מומלצים<small>שבועיים, 3 שבועות, חודש</small></span></a>
          <a class="glink" href="#/food"><span class="ic">🍜</span><span>מה לאכול<small>10 מנות שחייבים לטעום</small></span></a>
          <a class="glink" href="#/faq"><span class="ic">🛂</span><span>לפני שטסים<small>ויזה, כסף, SIM, תחבורה</small></span></a>
        </div>
      </div>
    </section>

    <section class="block" id="seasons">
      <div class="sec-head"><div>
        <div class="num">מתי לטוס</div>
        <h2>אין "עונה אחת" בוייטנאם</h2>
        <p>המדינה ארוכה 1,650 ק״מ, ובכל אזור מזג אוויר אחר. החדשות הטובות: בכל חודש יש איפה ליהנות. הנה הטבלה שאני משתמש בה כשאני מתכנן.</p>
      </div></div>
      <div class="season-wrap">
        <table class="season">
          <thead><tr><th></th>${MONTHS.map((m, i) => `<th class="${i === now ? 'now' : ''}">${m}</th>`).join('')}</tr></thead>
          <tbody>
            ${SEASONS.map(s => `<tr><td class="area">${esc(s.area)}<small>${esc(s.note)}</small></td>${s.m.map((v, i) => `<td class="${i === now ? 'now' : ''}" title="${MONTHS_FULL[i]}"><div class="cell c${v}"></div></td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
        <div class="legend"><span><i class="c3"></i>מעולה</span><span><i class="c2"></i>סביר / תלוי</span><span><i class="c1"></i>לא מומלץ (גשמים / קור / טייפונים)</span><span>▢ החודש הנוכחי</span></div>
      </div>
      <div class="now-box">📅 <b>טסים ב${MONTHS_FULL[now]}?</b> הכי טוב עכשיו: ${SEASONS.filter(s => s.m[now] === 3).map(s => s.area.split('—')[0].trim()).join(' · ') || 'בדקו את הטבלה'}.</div>
    </section>

    <section class="block" id="routes">
      <div class="sec-head"><div>
        <div class="num">מסלולים</div>
        <h2>מסלולים מוכנים</h2>
        <p>שלושה מסלולים שבניתי ובדקתי בשטח. לחצו על כל עצירה כדי לקפוץ ליעד.</p>
      </div></div>
      <div class="itins">
        ${ITINERARIES.map(it => `
          <div class="itin">
            <div class="days">${it.days}</div>
            <h3>${esc(it.name)}</h3>
            <div class="who">${esc(it.who)}</div>
            <ol>${it.steps.map(([n, days, id]) => `<li><a href="#/d/${id}">${esc(n)}</a><span>${days} ${days === 1 ? 'יום' : 'ימים'}</span></li>`).join('')}</ol>
          </div>`).join('')}
      </div>
    </section>

    <section class="block" id="food">
      <div class="sec-head"><div>
        <div class="num">מה לאכול</div>
        <h2>10 מנות שחייבים לטעום</h2>
        <p>האוכל הוא חצי מהסיבה לטוס לוייטנאם. הכלל שלי: אם יש שרפרפים קטנים מפלסטיק ומלא מקומיים — שבים.</p>
      </div></div>
      <div class="dishes">
        ${DISHES.map(x => `<div class="dish"><div class="im">${img(x.img || IMGS['dish|' + x.wiki], x.n)}</div><div class="t"><h4>${esc(x.n)}</h4><p>${esc(x.d)}</p></div></div>`).join('')}
      </div>
    </section>

    <section class="block" id="faq">
      <div class="sec-head"><div>
        <div class="num">לפני שטסים</div>
        <h2>כל מה שצריך לדעת לפני הטיסה</h2>
      </div></div>
      <div class="faq">
        ${FAQ.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
      </div>
    </section>

    ${ctaBand()}
  </div>`;

  bindSearch();
  if (scrollTo) requestAnimationFrame(() => document.getElementById(scrollTo)?.scrollIntoView());
  else window.scrollTo(0, 0);
}

function ctaBand() {
  return `
  <div class="cta-band">
    <div>
      <h2>מתכננים טיול לוייטנאם?</h2>
      <p>הצטרפו לקבוצת הייעוץ בוואטסאפ — שאלות על המסלול, טיפים ועדכונים מהשטח.</p>
    </div>
    <div class="cta-row">
      <a class="btn btn-red" href="${esc(SITE.whatsapp)}" target="_blank" rel="noopener">💬 לקבוצת הייעוץ בוואטסאפ</a>
    </div>
  </div>`;
}

// ─────────────────────────── SEARCH ───────────────────────────
const INDEX = DESTS.flatMap(d => [
  ...d.attractions.map(a => ({ d, kind: '📸 אטרקציה', t: a.he, s: a.n, im: attrImg(d, a), hash: `#/d/${d.id}/attractions` })),
  ...d.food.map(f => ({ d, kind: '🍜 אוכל', t: f.n, s: f.dish, hash: `#/d/${d.id}/eat` })),
  ...d.hotels.map(h => ({ d, kind: '🏨 מלון', t: h.n, s: TIERS[h.t], hash: `#/d/${d.id}/sleep` })),
  { d, kind: '📍 יעד', t: d.name, s: d.en, im: cardImg(d), hash: `#/d/${d.id}` },
]);
function bindSearch() {
  const q = document.getElementById('q'), out = document.getElementById('results');
  if (!q) return;
  q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase();
    if (v.length < 2) { out.innerHTML = ''; return; }
    const hits = INDEX.filter(x => (x.t + ' ' + x.s + ' ' + x.d.name + ' ' + x.d.en).toLowerCase().includes(v)).slice(0, 8);
    out.innerHTML = hits.length ? hits.map(x => `
      <a class="result" href="${x.hash}">${x.im ? img(x.im, x.t) : '<span class="ph"></span>'}
        <span><b>${esc(x.t)}</b><small>${x.kind} · ${esc(x.d.name)}</small></span></a>`).join('')
      : '<small style="color:var(--muted);padding:8px">לא נמצאו תוצאות</small>';
  });
}

// ─────────────────────────── DESTINATION ───────────────────────────
function renderDest(id, sub) {
  const d = DESTS.find(x => x.id === id);
  if (!d) return renderHome();
  const i = DESTS.indexOf(d), prev = DESTS[i - 1], next = DESTS[i + 1];
  document.title = `${d.name} (${d.en}) — אטרקציות, מסעדות ומלונות | ויאטנם — המדריך המלא`;

  $app.innerHTML = `
  <section class="hero d-hero">
    ${img(heroImg(d), d.name, 'loading="eager" fetchpriority="high"')}
    <div class="wrap fade-in">
      <div class="crumbs"><a href="#/">דף הבית</a> › <a href="#/toc">יעדים</a> › ${REGIONS[d.region]}</div>
      <span class="eyebrow">יעד ${chapNo(d)} מתוך ${DESTS.length}</span>
      <h1>${esc(d.name)}</h1>
      <p class="lead">${esc(d.tagline)}</p>
    </div>
  </section>

  <div class="wrap">
    <div class="d-info">
      <div><b>⏱️ כמה זמן</b><span>${esc(d.days)}</span></div>
      <div><b>🌤️ מתי הכי טוב</b><span>${esc(d.best)}</span></div>
      <div><b>📍 אזור</b><span>${REGIONS[d.region]} · ${esc(d.en)}</span></div>
    </div>
  </div>

  <nav class="subnav"><div class="wrap">
    <a href="#/d/${d.id}/story">הסיפור שלי</a>
    <a href="#/d/${d.id}/attractions">אטרקציות (${d.attractions.length})</a>
    <a href="#/d/${d.id}/how">איך מגיעים</a>
    <a href="#/d/${d.id}/eat">איפה אוכלים</a>
    <a href="#/d/${d.id}/sleep">איפה ישנים</a>
  </div></nav>

  <div class="wrap">
    <section class="block" id="story" style="padding-top:48px">
      <div class="intro">
        <p class="story">${esc(d.intro)}</p>
        <div class="tip"><h4>💡 הטיפ שלי</h4><p>${esc(d.tip)}</p></div>
      </div>
    </section>

    <section class="block" id="attractions">
      <div class="sec-head"><div>
        <div class="num">אטרקציות</div>
        <h2>${d.attractions.length} דברים שחייבים לעשות ב${esc(d.name.split(' ')[0])}</h2>
      </div></div>
      <div class="attr-grid">
        ${d.attractions.map((a, k) => `
          <article class="attr">
            <div class="im"><span class="fallback">🏞️</span>${img(attrImg(d, a), a.he, 'style="position:relative"')}<span class="no">${k + 1}</span></div>
            <div class="body">
              <h3>${esc(a.he)}</h3>
              <div class="en">${esc(a.n)}</div>
              <p>${esc(a.d)}</p>
              <div class="links"><a class="chip" href="${maps(a.n, d.en)}" target="_blank" rel="noopener">📍 במפה</a></div>
            </div>
          </article>`).join('')}
      </div>
    </section>

    <section class="block" id="how">
      <div class="sec-head"><div>
        <div class="num">איך מגיעים</div>
        <h2>דרכי הגעה ל${esc(d.name.split(' ')[0])}</h2>
      </div></div>
      <div class="how">
        ${d.getThere.map(([ic, t]) => `<div class="how-item"><span class="ic">${ic}</span><p>${esc(t)}</p></div>`).join('')}
      </div>
    </section>

    <section class="block" id="eat">
      <div class="sec-head"><div>
        <div class="num">איפה אוכלים</div>
        <h2>המסעדות שאני ממליץ עליהן</h2>
      </div></div>
      <div class="food-grid">
        ${d.food.map(f => `
          <div class="food">
            <div class="f-im">${foodImgHtml(d, f)}<span class="tag">${esc(f.dish)}</span></div>
            <h3>${esc(f.n)}</h3>
            <p>${esc(f.d)}</p>
            <div><a class="chip red" href="${maps(f.n, d.en)}" target="_blank" rel="noopener">📍 פתחו במפה וביקורות</a></div>
          </div>`).join('')}
      </div>
    </section>

    <section class="block" id="sleep">
      <div class="sec-head">
        <div>
          <div class="num">איפה ישנים</div>
          <h2>המלונות המומלצים</h2>
          <p>מחולקים לפי תקציב. "מחירים וזמינות" פותח את Agoda — הקלידו את שם המלון בחיפוש וקבלו את המחיר העדכני לתאריכים שלכם.</p>
        </div>
        <div class="tier-filter" id="tiers">
          <button class="on" data-t="0">הכל</button>
          ${[1, 2, 3].filter(t => d.hotels.some(h => h.t === t)).map(t => `<button data-t="${t}">${TIERS[t]}</button>`).join('')}
        </div>
      </div>
      <div class="hotel-grid" id="hotels">
        ${d.hotels.map(h => `
          <div class="hotel" data-t="${h.t}">
            <div class="h-im">${hotelImgHtml(d, h)}<span class="tier">${TIERS[h.t]}</span></div>
            <h3>${esc(h.n)}</h3>
            <p>${esc(h.d)}</p>
            <div class="links">
              <a class="btn-agoda" href="${esc(agodaHotel(d, h))}" target="_blank" rel="noopener sponsored">מחירים וזמינות ←</a>
              <a class="chip" href="${maps(h.n, d.en)}" target="_blank" rel="noopener">📍 מפה</a>
            </div>
          </div>`).join('')}
      </div>
      <div class="all-hotels"><a class="btn btn-line" href="${agodaCity(d)}" target="_blank" rel="noopener sponsored">🔎 כל המלונות ב${esc(d.name.split(' ')[0])} ב-Agoda</a></div>
    </section>

    <div class="chapter-nav">
      ${prev ? `<a href="#/d/${prev.id}"><small>→ היעד הקודם · יעד ${chapNo(prev)}</small><b>${esc(prev.name)}</b></a>` : `<a href="#/toc"><small>→ חזרה</small><b>יעדים</b></a>`}
      ${next ? `<a class="next" href="#/d/${next.id}"><small>היעד הבא · יעד ${chapNo(next)} ←</small><b>${esc(next.name)}</b></a>` : `<a class="next" href="#/routes"><small>סיימתם את כל היעדים ←</small><b>מסלולים מומלצים</b></a>`}
    </div>

    ${ctaBand()}
  </div>`;

  document.getElementById('tiers').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    document.querySelectorAll('#tiers button').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('#hotels .hotel').forEach(h => { h.style.display = b.dataset.t === '0' || h.dataset.t === b.dataset.t ? '' : 'none'; });
  });

  const links = [...document.querySelectorAll('.subnav a')];
  const spy = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle('on', l.hash.endsWith('/' + en.target.id)));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['story', 'attractions', 'how', 'eat', 'sleep'].forEach(s => spy.observe(document.getElementById(s)));

  if (sub) requestAnimationFrame(() => document.getElementById(sub)?.scrollIntoView());
  else window.scrollTo(0, 0);
}

// ─────────────────────────── ROUTER ───────────────────────────
let lastView = '';
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'd') {
    const view = 'd/' + parts[1];
    if (view === lastView && parts[2]) { document.getElementById(parts[2])?.scrollIntoView(); return; }
    lastView = view; renderDest(parts[1], parts[2]);
  } else {
    document.title = 'ויאטנם — המדריך המלא | כל היעדים, האטרקציות, המסעדות והמלונות';
    if (lastView === 'home' && parts[0]) { document.getElementById(parts[0])?.scrollIntoView(); return; }
    lastView = 'home'; renderHome(parts[0]);
  }
}
window.addEventListener('hashchange', route);
document.getElementById('year').textContent = new Date().getFullYear();
route();
