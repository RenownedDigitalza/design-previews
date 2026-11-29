// Beauty Foundation template (copied from the real-estate demo in demo/calder-wynn-13): nav, menu, dock, strips, open hours, the hero
// slideshow, the gallery row, the booking steps, the demo AI chat, the map and the logo intro.
// Nothing here is business-specific: the hours, services, barbers and chat script come from business.mjs, which
// build.mjs writes into every page as <script id="biz-data">.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const calm = reduced;
  const D = JSON.parse($('#biz-data')?.textContent || '{}');
  const nav = $('#nav');
  const dock = $('#dock');
  const hero = $('.hero');
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode: this visit only */ } },
  };

  /* home links: whichever home version the visitor came in on (framed.html is the default on the other pages) */
  try {
    const page = location.pathname.split('/').pop();
    if (page === 'index.html' || page === 'framed.html') sessionStorage.setItem('home-version', page);
    else if (page === '') sessionStorage.setItem('home-version', 'index.html');
    if (sessionStorage.getItem('home-version') === 'index.html') $$('a[href^="framed.html"]').forEach((a) => { a.setAttribute('href', a.getAttribute('href').replace(/^framed\.html/, 'index.html')); });
  } catch { /* private mode: keep the default */ }

  /* nav: solid once the hero has scrolled under it (always solid on the other pages) */
  // version B: scrolling down, the bar scrolls away with the hero (the logo stays in its cut-out) and the floating bar
  // drops in once past it; scrolling back up, the floating bar stays until the very top, then slips back into place
  const framedNav = !!hero && document.body.classList.contains('framed');
  // the hero's height is measured when it changes, not on every scroll step (that made arrow-key scrolling stutter)
  let heroH = hero ? hero.offsetHeight : 0;
  if (hero) new ResizeObserver(() => { heroH = hero.offsetHeight; }).observe(hero);
  const onScroll = () => {
    const solid = !hero || window.scrollY > heroH - 90;
    if (framedNav) {
      if (solid) nav.classList.add('is-solid');
      else if (window.scrollY <= 1) nav.classList.remove('is-solid');
    } else nav.classList.toggle('is-solid', solid);
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', onScroll);
  setTimeout(onScroll, 2400); // after the logo intro, which holds the page still

  /* the dock shows once the visitor has left the landing screen */
  let pastHero = !hero;
  let bookBox = false;
  const setDock = () => dock && dock.classList.toggle('is-on', pastHero && !bookBox && !document.body.classList.contains('is-locked'));
  // ...and slides away while the closing "Book my cut" band is on screen, so there's never two Book buttons at once
  const boxes = [$('.cta .band')].filter(Boolean);
  if (boxes.length && dock) {
    const seen = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      const v = seen.size > 0; if (v !== bookBox) { bookBox = v; setDock(); }
    }, { rootMargin: '-120px 0px -120px 0px' });
    boxes.forEach((b) => io.observe(b));
  }
  /* while the page is scrolling, the glowing buttons hold still, so arrow-key and wheel scrolling stay smooth */
  let scrollT;
  addEventListener('scroll', () => {
    if (!scrollT) document.documentElement.classList.add('is-scrolling');
    clearTimeout(scrollT);
    scrollT = setTimeout(() => { document.documentElement.classList.remove('is-scrolling'); scrollT = 0; }, 180);
  }, { passive: true });
  const fabEl = $('.wa-fab');
  if (hero) document.body.classList.add('has-hero');
  const setFab = () => fabEl && fabEl.classList.toggle('is-on', pastHero);
  // on a phone's landing screen, lift the chat button above the hero text so it never covers the hero buttons
  const placeFab = () => {
    if (!fabEl || !hero) return;
    const label = $('.hero .label');
    const pill = $('[data-open-hours] summary');
    const lift = window.innerHeight - label.getBoundingClientRect().top + 14;
    const fabTop = window.innerHeight - lift - fabEl.offsetHeight;
    const pillBottom = pill ? pill.getBoundingClientRect().bottom : 0;
    const room = fabTop > pillBottom + 10;
    fabEl.style.setProperty('--fab-hero-bottom', room ? Math.round(lift) + 'px' : '96px');
    fabEl.classList.toggle('is-tucked', !room); // no room beside the hero's words: wait until the visitor scrolls on
  };
  if (hero) { placeFab(); window.addEventListener('resize', placeFab); document.fonts?.ready.then(placeFab); }
  if (hero) new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; setDock(); setFab(); }, { threshold: 0.15 }).observe(hero);
  else window.addEventListener('scroll', () => { pastHero = window.scrollY > 420; setDock(); }, { passive: true });

  /* menu: a dropdown that opens under the menu button; the same button (now an X) closes it */
  const sheet = $('#sheet');
  const openBtn = $('[data-menu-open]');
  const isOpen = () => sheet.classList.contains('is-open');
  const place = () => {
    const r = openBtn.getBoundingClientRect();
    sheet.style.top = `${Math.round(r.bottom + 10)}px`;
    sheet.style.right = `${Math.max(12, Math.round(innerWidth - r.right))}px`;
  };
  const setMenu = (open) => {
    if (open) place();
    sheet.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    openBtn.setAttribute('aria-label', open ? 'Close the menu' : 'Open the menu');
    $('use', openBtn)?.setAttribute('href', open ? '#close' : '#menu');
    if (!open && sheet.contains(document.activeElement)) openBtn.focus({ preventScroll: true });
  };
  openBtn.addEventListener('click', () => setMenu(!isOpen()));
  $$('[data-menu-link]', sheet).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) setMenu(false); });
  document.addEventListener('click', (e) => { if (isOpen() && !sheet.contains(e.target) && !openBtn.contains(e.target)) setMenu(false); });
  addEventListener('scroll', () => { if (isOpen()) place(); }, { passive: true });
  addEventListener('resize', () => { if (isOpen()) place(); });

  /* the glow's strip of light: a clipping span the strip slides inside (transform only, so it runs on the graphics card) */
  $$('.btn--glow').forEach((b) => { if (!b.querySelector('.glow-run')) b.insertAdjacentHTML('afterbegin', '<span class="glow-run" aria-hidden="true"></span>'); });

  /* the strips loop seamlessly at one fixed speed: nothing pauses, slows or stops them */
  $$('.strip__track').forEach((track) => {
    [...track.children].forEach((chip) => { const c = chip.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
  });
  /* version B: the top-left cut-out is sized to hold the logo and (from tablet up) the open-hours pill */
  const notch = $('[data-notch]');
  const sizeNotch = () => {
    if (!notch || !document.body.classList.contains('framed')) return;
    const hr = hero.getBoundingClientRect();
    const top0 = hr.top + window.scrollY;
    const lr = $('.nav .logo').getBoundingClientRect();
    const pr = $('[data-open-hours] summary').getBoundingClientRect();
    const wide = window.innerWidth >= 640;
    const w = Math.max(lr.right - hr.left, wide ? pr.right - hr.left : 0) + 18;
    const h = (wide ? pr.bottom + window.scrollY - top0 : lr.bottom - top0) + 14;
    notch.style.setProperty('--notch-w', `${Math.round(w)}px`);
    notch.style.setProperty('--notch-h', `${Math.round(h)}px`);
  };
  window.addEventListener('resize', sizeNotch);
  // the hero's photo arrows sit just left of the bottom-right rating tab, whatever its size
  const sizeCut = () => { const cut = $('.framed .hero__cut'); if (!cut || !hero) return; hero.style.setProperty('--cut-w', `${cut.offsetWidth}px`); hero.style.setProperty('--cut-h', `${cut.offsetHeight}px`); };
  sizeCut(); window.addEventListener('resize', sizeCut); document.fonts?.ready.then(sizeCut);
  document.fonts?.ready.then(sizeNotch);

  /* times: "9.5" in the data = 09:30 */
  const hhmm = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
  const HOURS = D.hours || {};
  const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  /* open hours on the landing screen: live open or closed in South African time, today's row highlighted */
  const hoursBox = $('[data-open-hours]');
  if (hoursBox) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-ZA', { timeZone: 'Africa/Johannesburg', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    const dow = DAY.indexOf(parts.weekday.slice(0, 3));
    const hr = +parts.hour + +parts.minute / 60;
    const todayKey = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(new Date()); // 2026-12-16
    const today = (D.closed || []).includes(todayKey) ? null : HOURS[dow];
    const open = today && hr >= today[0] && hr < today[1];
    let text;
    if (open) text = `Open now · until ${hhmm(today[1])}`;
    else if (today && hr < today[0]) text = `Closed · opens ${hhmm(today[0])}`;
    else { let d = dow, i = 0; do { d = (d + 1) % 7; i++; } while (!HOURS[d] && i < 7); text = HOURS[d] ? `Closed · opens ${DAY[d]} ${hhmm(HOURS[d][0])}` : 'Closed'; }
    $('[data-open-status]', hoursBox).textContent = text;
    hoursBox.classList.toggle('is-open', !!open);
    $$('[data-days]', hoursBox).forEach((row) => row.classList.toggle('is-today', row.dataset.days.split(',').includes(String(dow))));
    sizeNotch();
  }

  /* ---------- the hero slideshow: a moment on the still, then the cuts cross-fade in ----------
     a seamless cross-fade: the next photo is decoded before it starts, fades in over the current one (which stays put
     underneath), and every photo drifts slowly from the moment it appears until it has gone, so nothing ever jumps */
  const EVERY = 3000;
  const ready = (im) => {
    if (!im.getAttribute('src') && im.dataset.src) { if (im.dataset.srcset) im.srcset = im.dataset.srcset; im.src = im.dataset.src; }
    im.loading = 'eager';
    return im.decode ? im.decode().catch(() => {}) : Promise.resolve();
  };
  // swiping a slideshow. Touch uses touch events (the most dependable on phones); a mouse can drag too.
  // Only sideways moves count: up-and-down still scrolls the page, and buttons and links inside keep working.
  const swipe = (el, prev, next) => {
    let x0 = null, y0 = 0, t0 = 0, moved = false;
    const skip = (t) => t.closest('button, summary, details, .btn, .hero__cap, .hero__cut, .open');
    const start = (x, y, t) => { if (skip(t)) { x0 = null; return; } x0 = x; y0 = y; t0 = performance.now(); moved = false; };
    const move = (x) => { if (x0 !== null && Math.abs(x - x0) > 8) moved = true; };
    const end = (x, y) => {
      if (x0 === null) return;
      const dx = x - x0, dy = y - y0; x0 = null;
      // a slow drag must travel 30px; a quick flick counts from 12px, even if it is a little diagonal
      const quick = performance.now() - t0 < 250;
      if ((Math.abs(dx) > 30 || (quick && Math.abs(dx) > 12)) && Math.abs(dx) > Math.abs(dy) * (quick ? 0.8 : 1)) (dx < 0 ? next : prev)();
    };
    el.addEventListener('touchstart', (e) => { if (e.touches.length === 1) start(e.touches[0].clientX, e.touches[0].clientY, e.target); else x0 = null; }, { passive: true });
    el.addEventListener('touchmove', (e) => move(e.touches[0].clientX), { passive: true });
    el.addEventListener('touchend', (e) => end(e.changedTouches[0].clientX, e.changedTouches[0].clientY), { passive: true });
    el.addEventListener('touchcancel', () => { x0 = null; }, { passive: true });
    el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch' && e.button === 0) start(e.clientX, e.clientY, e.target); });
    el.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') move(e.clientX); });
    el.addEventListener('pointerup', (e) => { if (e.pointerType !== 'touch') end(e.clientX, e.clientY); });
    el.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true); // a swipe is not a tap
    el.addEventListener('dragstart', (e) => e.preventDefault()); // no ghost image when dragging with a mouse
  };
  const runShow = (box, imgs, dashes, cap, arrows) => {
    const N = imgs.length, at = (n) => ((n % N) + N) % N;
    let i = 0, goal = 0, on = true, busy = false, seq = 0;
    const mark = () => {
      dashes.forEach((dd, k) => { dd.classList.toggle('is-done', k < i); dd.classList.remove('is-on'); });
      if (dashes[i]) { void dashes[i].offsetWidth; dashes[i].classList.add('is-on'); }
      if (cap) { cap.textContent = imgs[i].dataset.cap; if (imgs[i].dataset.href) cap.href = imgs[i].dataset.href; }
    };
    const neighbours = () => { ready(imgs[at(i + 1)]); ready(imgs[at(i - 1)]); }; // both ways, so a swipe back never waits
    // one cross-fade at a time; swipes made meanwhile are remembered (goal) rather than dropped
    const step = () => {
      if (busy || goal === i) return;
      busy = true;
      const next = goal, cur = imgs[i], im = imgs[next];
      ready(im).then(() => {
        imgs.forEach((x) => { if (x !== cur) x.classList.remove('is-prev'); });
        cur.classList.remove('is-on'); cur.classList.add('is-prev');
        im.classList.add('is-on');
        i = next; mark(); busy = false;
        const tok = ++seq;
        setTimeout(() => { if (tok === seq) cur.classList.remove('is-prev'); }, box.classList.contains('is-manual') ? 450 : 1400);
        neighbours();
        step();
      });
    };
    const show = (n) => { goal = at(n); step(); };
    mark();
    let timer = 0;
    const loop = () => { clearTimeout(timer); if (!calm) timer = setTimeout(() => { if (on && !document.hidden) show(goal + 1); loop(); }, EVERY); };
    // by hand: a quick fade (CSS .is-manual), and every photo starts loading so fast swipes never wait
    let manualT = 0, all = false;
    const byHand = (d) => { box.classList.add('is-manual'); clearTimeout(manualT); manualT = setTimeout(() => box.classList.remove('is-manual'), 1600); if (!all) { all = true; imgs.forEach(ready); } show(goal + d); loop(); };
    swipe(box, () => byHand(-1), () => byHand(1));
    // the little arrows (laptops have no swipe): same as a swipe
    if (arrows) [['[data-show-prev]', -1], ['[data-show-next]', 1]].forEach(([q, d]) => $(q, arrows)?.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); byHand(d); }));
    neighbours();
    if (calm) return;
    new IntersectionObserver(([e]) => { on = e.isIntersecting; box.classList.toggle('is-paused', !on); }).observe(box);
    loop();
  };
  const heroShow = $('[data-hero-show]');
  if (heroShow && !calm) {
    const bar = $('[data-hero-bar]');
    let begun = false;
    const begin = () => {
      if (begun) return; begun = true;
      const imgs = $$('.hero__slide', heroShow);
      ready(imgs[0]).then(() => { // only the first photo now; runShow readies each next one a slide ahead
        imgs[0].classList.add('is-on');
        bar?.classList.add('is-on');
        const heroNav = $('[data-hero-nav]'); heroNav?.classList.add('is-on');
        runShow(hero, imgs, bar ? $$('.hero__dashes i', bar) : [], $('[data-hero-cap]'), heroNav);
      });
    };
    // first visit: wait for the logo intro to finish, then a moment on the still; later visits: a moment on the still
    if (document.documentElement.classList.contains('is-intro')) {
      addEventListener('intro:done', () => setTimeout(begin, 1800), { once: true });
      setTimeout(begin, 14000); // safety net
    } else setTimeout(begin, 2200);
  }

  /* ---------- the gallery row: swipe on phones; the arrows on laptops move it one card at a time ---------- */
  const cuts = $('[data-cuts]');
  if (cuts) {
    const prev = $('[data-cuts-prev]'), next = $('[data-cuts-next]');
    const stepW = () => { const c = cuts.firstElementChild; return c ? c.getBoundingClientRect().width + 16 : 300; };
    const edges = () => { prev.disabled = cuts.scrollLeft < 4; next.disabled = cuts.scrollLeft > cuts.scrollWidth - cuts.clientWidth - 4; };
    prev.addEventListener('click', () => cuts.scrollBy({ left: -stepW(), behavior: calm ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => cuts.scrollBy({ left: stepW(), behavior: calm ? 'auto' : 'smooth' }));
    cuts.addEventListener('scroll', () => requestAnimationFrame(edges), { passive: true });
    addEventListener('resize', edges); edges();
  }

  /* ---------- live availability ----------
     DEMO: made up per person, day and time (the same every time for the same day), plus anything booked in this browser.
     For a real client this comes from their booking system. Start times run every 30 minutes; a service blocks as many
     half-hours as it takes, and the last start leaves time to finish before closing.
     availability 'blocks' (business.mjs theme, for salons with long services): each person's day is made-up bookings of
     1 to 3.5 hours with gaps of up to 4 hours, so a 5-hour braid finds a real free stretch instead of a scatter of half-hours. */
  const SERVICES = D.services || [], TEAM = D.team || [];
  const WD = { any: 'Any barber', Staff: 'Barber', paidAfter: 'paid after your cut', ...(D.words || {}) }; // the barber's words unless business.mjs sets its own
  const dur = (m) => (D.dur === 'hours' && m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`);
  // who can do the chosen service (service.staff in business.mjs; everyone when it isn't set)
  let pool = TEAM.map((p) => p.id);
  const BOOKINGS = 'bk-bookings';
  const STEP_MIN = 30, AHEAD_DAYS = 42;
  const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; };
  const booked = () => store.get(BOOKINGS, []);
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const toHHMM = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const starts = (d, mins) => {
    const h = HOURS[d.getDay()]; if (!h) return [];
    const out = []; for (let m = h[0] * 60; m + mins <= h[1] * 60; m += STEP_MIN) out.push(m);
    return out;
  };
  // a better-stirred hash for the blocks: the plain one gives neighbouring keys similar values, which made whole days solid
  const mix = (str) => { let x = Math.round(hash(str) * 4294967295) >>> 0; x ^= x >>> 16; x = Math.imul(x, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967295; };
  const madeUp = {};
  const busyBlocks = (barber, d) => { // [start, end) in minutes: made-up bookings laid end to end, with gaps
    const k = barber + key(d); if (madeUp[k]) return madeUp[k];
    const h = HOURS[d.getDay()], out = []; let m = h ? h[0] * 60 : 0, n = 0;
    while (h && m < h[1] * 60) {
      const r = mix(k + 'b' + n++);
      if (r < 0.4) { const len = (2 + Math.floor(mix(k + 'l' + n) * 6)) * STEP_MIN; out.push([m, m + len]); m += len; } // a booking of 1 to 3.5 hours
      else m += (1 + Math.floor(mix(k + 'g' + n) * 8)) * STEP_MIN; // a gap of 30 minutes to 4 hours
    }
    return (madeUp[k] = out);
  };
  const barberFree = (barber, d, start, mins) => {
    const k = key(d), mine = booked();
    if (hash(barber + k + 'off') < 0.08) return false; // a day off now and then
    const blocks = D.availability === 'blocks' ? busyBlocks(barber, d) : null;
    for (let m = start; m < start + mins; m += STEP_MIN) {
      if (blocks ? blocks.some(([a, b]) => m < b && m + STEP_MIN > a) : hash(barber + k + m) < 0.38) return false;
      if (mine.some((b) => b.barber === barber && b.date === k && m < b.start + b.mins && m + STEP_MIN > b.start)) return false;
    }
    return true;
  };
  const whoFree = (barber, d, start, mins) => {
    const at = new Date(d); at.setHours(0, start, 0, 0);
    if (at - new Date() < 60 * 60 * 1000) return []; // at least an hour from now
    if (hash(key(d) + 'shop-full') < 0.12) return []; // a fully booked day for the whole shop
    return (barber === 'any' ? pool : [barber]).filter((b) => barberFree(b, d, start, mins));
  };
  const dayState = (barber, mins, d) => {
    const max = today0(); max.setDate(max.getDate() + AHEAD_DAYS);
    if (!HOURS[d.getDay()] || d < today0() || d > max || (D.closed || []).includes(key(d))) return 'closed';
    return starts(d, mins).some((m) => whoFree(barber, d, m, mins).length) ? 'free' : 'full';
  };
  const fmtDay = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); // Wednesday 2 December
  const money = (n) => 'R ' + n.toLocaleString('en-US');
  const priceOf = (s) => (s.from ? 'from ' : '') + money(s.price);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- booking: 1 service, 2 barber, 3 day and time, 4 details, then the confirmation ----------
     DEMO: the booking is kept only in this visitor's browser (localStorage 'bk-bookings'), and nothing is sent anywhere. */
  const steps = $$('[data-step]');
  if (steps.length) {
    const state = { service: null, barber: 'any', date: null, time: null };
    const svc = () => SERVICES.find((s) => s.id === state.service);
    const barberName = (id) => (id === 'any' ? WD.any : (TEAM.find((p) => p.id === id) || {}).name || '');
    const stepper = $$('[data-stepper] li');
    const show = (n) => {
      steps.forEach((s) => { s.hidden = s.dataset.step !== String(n); });
      stepper.forEach((li, i) => { li.classList.toggle('is-done', n === 'done' || i + 1 < n); li.classList.toggle('is-now', i + 1 === n); });
      const panel = $(`[data-step="${n}"]`);
      window.scrollTo({ top: Math.max(0, $('.stepper').getBoundingClientRect().top + window.scrollY - 110), behavior: reduced ? 'auto' : 'smooth' });
      if (n === 'done') panel.focus({ preventScroll: true });
    };
    const sum = () => {
      const s = svc();
      $('[data-sum-service]').textContent = s ? s.name : 'Not chosen yet';
      $('[data-sum-barber]').textContent = barberName(state.barber);
      $('[data-sum-day]').textContent = state.date ? state.date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : '–';
      $('[data-sum-time]').textContent = state.time != null ? toHHMM(state.time) + (D.finish && s ? ` to ${toHHMM(state.time + s.mins)}` : '') : '–'; // finish: the time they're done (business.mjs theme)
      $('[data-sum-price]').textContent = s ? priceOf(s) : '–';
    };

    /* step 1: the service (picked already when they came from a service card: book.html?service=skin-fade) */
    const s1 = $('[data-step="1"]');
    const radios = $$('input[name="service"]', s1);
    const pickService = (r) => {
      state.service = r.value; state.date = null; state.time = null;
      const s = svc(); const img = $('[data-sum-img]'); img.src = s.img; img.alt = s.name;
      // step 2 lists only the people who do this service; a pick who doesn't goes back to "Any"
      pool = TEAM.map((p) => p.id).filter((id) => !s.staff || s.staff.includes(id));
      $$('input[name="barber"]').forEach((b) => {
        const off = b.value !== 'any' && !pool.includes(b.value);
        b.closest('label').hidden = off;
        if (off && b.checked) { b.checked = false; $('input[name="barber"][value="any"]').checked = true; state.barber = 'any'; }
      });
      $('[data-next]', s1).disabled = false; sum();
    };
    radios.forEach((r) => r.addEventListener('change', () => pickService(r)));
    const pre = radios.find((r) => r.value === new URLSearchParams(location.search).get('service'));
    if (pre) { pre.checked = true; pickService(pre); }
    $('[data-next]', s1).addEventListener('click', () => show(2));

    /* step 2: the barber ("Any barber" is the default: the first free chair) */
    const s2 = $('[data-step="2"]');
    $$('input[name="barber"]', s2).forEach((r) => r.addEventListener('change', () => { state.barber = r.value; state.date = null; state.time = null; sum(); }));
    $('[data-next]', s2).addEventListener('click', () => { view = new Date(today0().getFullYear(), today0().getMonth(), 1); drawCal(); drawTimes(); next3.disabled = state.time == null; show(3); });

    /* step 3: the calendar and the free times */
    const s3 = $('[data-step="3"]');
    const grid = $('[data-cal-grid]');
    const next3 = $('[data-next]', s3);
    let view = new Date(today0().getFullYear(), today0().getMonth(), 1);
    const drawCal = () => {
      const mins = svc()?.mins || 30;
      const first = new Date(view);
      $('[data-cal-title]').textContent = first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
      const start = (first.getDay() + 6) % 7; // Monday first
      const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      let html = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<span class="cal__dow" aria-hidden="true">${d}</span>`).join('');
      for (let i = 0; i < start; i++) html += '<span class="day day--empty"></span>';
      for (let n = 1; n <= days; n++) {
        const d = new Date(first.getFullYear(), first.getMonth(), n);
        const st = dayState(state.barber, mins, d);
        const sel = state.date && key(state.date) === key(d);
        const free = st === 'free' ? starts(d, mins).filter((m) => whoFree(state.barber, d, m, mins).length).length : 0;
        const note = st === 'full' ? 'Full' : st === 'free' ? `${free} free` : '';
        html += `<button type="button" class="day day--${st}" data-day="${key(d)}" ${st !== 'free' ? 'disabled' : ''} aria-pressed="${!!sel}" aria-label="${fmtDay(d)}${st === 'full' ? ', fully booked' : st === 'closed' ? ', closed' : `, ${free} free times`}">${n}<small>${note}</small></button>`;
      }
      grid.innerHTML = html;
      const t = today0();
      $('[data-cal-prev]').disabled = view.getFullYear() === t.getFullYear() && view.getMonth() === t.getMonth();
      $('[data-cal-next]').disabled = (view.getFullYear() - t.getFullYear()) * 12 + view.getMonth() - t.getMonth() >= 1;
    };
    const drawTimes = () => {
      const box = $('[data-times]');
      if (!state.date) { box.hidden = true; return; }
      const mins = svc()?.mins || 30;
      box.hidden = false;
      $('[data-times-title]').textContent = `Free times on ${fmtDay(state.date)}${D.finish ? `, done about ${dur(mins)} later` : ''}`;
      $('[data-times-grid]').innerHTML = starts(state.date, mins).map((m) => { const f = whoFree(state.barber, state.date, m, mins).length > 0; return `<button type="button" class="time" data-time="${m}" ${f ? '' : 'disabled'} aria-pressed="${state.time === m}" aria-label="${toHHMM(m)}${f ? '' : ', taken'}">${toHHMM(m)}</button>`; }).join('');
    };
    grid.addEventListener('click', (e) => {
      const b = e.target.closest('[data-day]'); if (!b || b.disabled) return;
      const [y, m, d] = b.dataset.day.split('-').map(Number);
      state.date = new Date(y, m - 1, d); state.time = null; next3.disabled = true;
      drawCal(); drawTimes(); sum();
      $('[data-times]').scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    });
    $('[data-times-grid]').addEventListener('click', (e) => {
      const b = e.target.closest('[data-time]'); if (!b || b.disabled) return;
      state.time = +b.dataset.time; next3.disabled = false; drawTimes(); sum();
    });
    $('[data-cal-prev]').addEventListener('click', () => { view.setMonth(view.getMonth() - 1); drawCal(); });
    $('[data-cal-next]').addEventListener('click', () => { view.setMonth(view.getMonth() + 1); drawCal(); });
    next3.addEventListener('click', () => {
      const s = svc();
      $('[data-recap]').innerHTML = `<span><b>${esc(s.name)}</b></span><span>${esc(barberName(state.barber))}</span><span>${fmtDay(state.date)}</span><span><b>${toHHMM(state.time)}</b>${D.finish ? ` to ${toHHMM(state.time + s.mins)}` : ''} · ${priceOf(s)}</span><button type="button" data-change>Change</button>`;
      $('[data-change]').addEventListener('click', () => show(3));
      show(4);
    });
    // live: availability is re-read every 30 seconds and when another tab books a slot
    const refresh = () => {
      if (!state.service || s3.hidden) return;
      const mins = svc().mins;
      if (state.date && state.time != null && !whoFree(state.barber, state.date, state.time, mins).length) { state.time = null; next3.disabled = true; sum(); }
      drawCal(); drawTimes();
    };
    setInterval(refresh, 30000);
    window.addEventListener('storage', refresh);

    /* mobile numbers: spaced as they are typed, the South African way: 082 555 0142, or +27 82 555 0142 */
    const tel = $('#d-phone');
    if (tel) {
      const fmt = (v) => {
        const intl = v.trim().startsWith('+');
        const d = v.replace(/\D/g, '').slice(0, intl ? 11 : 10);
        if (intl) return ('+' + [d.slice(0, 2), d.slice(2, 4), d.slice(4, 7), d.slice(7, 11)].filter(Boolean).join(' ')).trim();
        return [d.slice(0, 3), d.slice(3, 6), d.slice(6, 10)].filter(Boolean).join(' ');
      };
      const tidy = () => {
        const at = tel.selectionStart ?? tel.value.length;
        const digitsBefore = tel.value.slice(0, at).replace(/\D/g, '').length; // keep the cursor after the same digit
        const out = fmt(tel.value);
        if (out === tel.value) return;
        tel.value = out;
        let pos = 0, seen = 0;
        while (pos < out.length && seen < digitsBefore) { if (/\d/.test(out[pos])) seen++; pos++; }
        try { tel.setSelectionRange(pos, pos); } catch { /* some inputs don't allow it */ }
      };
      tel.addEventListener('input', tidy); tel.addEventListener('change', tidy);
      tel.setAttribute('maxlength', '16');
    }

    /* step 4: details, then confirm */
    $$('[data-back]').forEach((b) => b.addEventListener('click', () => show(+b.closest('[data-step]').dataset.step - 1)));
    const form = $('[data-details]');
    let sending = false;
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (sending) return; // a double tap books once
      let firstBad = null, n = 0;
      [form.name, form.phone, form.email].forEach((f) => {
        const v = f.value.trim();
        const bad = (f.required && !v) || (f.type === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) || (f.type === 'tel' && v.replace(/\D/g, '').length < 9);
        f.setAttribute('aria-invalid', String(!!bad));
        document.getElementById(f.getAttribute('aria-describedby')).hidden = !bad;
        if (bad) { n++; firstBad ||= f; }
      });
      const st = $('.form__status', form);
      if (n) { st.textContent = n === 1 ? 'One field needs fixing.' : `${n} fields need fixing.`; firstBad.focus(); return; }
      const s = svc();
      const who = whoFree(state.barber, state.date, state.time, s.mins);
      if (!who.length) { st.textContent = 'Someone just took that time. Pick another one.'; state.time = null; next3.disabled = true; show(3); drawCal(); drawTimes(); sum(); return; }
      sending = true;
      // "Any barber": the first free chair, spread fairly so one barber doesn't get every booking
      const barber = state.barber === 'any' ? who[Math.floor(hash(key(state.date) + state.time) * who.length)] : state.barber;
      // the spam guard: a filled-in hidden field means a bot, so nothing is kept (the screen looks the same)
      if (!form.website.value) { const all = booked(); all.push({ barber, service: s.id, mins: s.mins, date: key(state.date), start: state.time }); store.set(BOOKINGS, all); }
      $('[data-done-list]').innerHTML = [['Service', s.name], [WD.Staff, barberName(barber)], ['Day', fmtDay(state.date)], ['Time', D.finish ? `${toHHMM(state.time)}, done by ${toHHMM(state.time + s.mins)} (about ${dur(s.mins)})` : `${toHHMM(state.time)}, about ${dur(s.mins)}`], ['Price', `${priceOf(s)}, ${WD.paidAfter}`], ['Name', form.name.value.trim()]].map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');
      st.textContent = '';
      show('done');
      sending = false;
    });
    $('[data-again]').addEventListener('click', () => {
      form.reset(); radios.forEach((r) => { r.checked = false; });
      $$('input[name="barber"]', s2).forEach((r) => { r.checked = r.value === 'any'; });
      Object.assign(state, { service: null, barber: 'any', date: null, time: null });
      $('[data-next]', s1).disabled = true; next3.disabled = true; sum(); show(1);
    });
  }

  /* ---------- the demo AI chat (the script comes from business.mjs: chat) ---------- */
  const wa = $('#wa-chat');
  const fab = $('.wa-fab');
  const C = D.chat || { demo: [], replies: [], quick: [] };
  const body = $('[data-wa-body]', wa);
  const status = $('[data-wa-status]', wa);
  const time = () => new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });
  const scrollDown = () => { body.scrollTop = body.scrollHeight; };
  const say = (who, html) => { const m = document.createElement('div'); m.className = `msg msg--${who}`; m.innerHTML = `${html}<time>${time()}</time>`; body.appendChild(m); scrollDown(); };
  const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? Math.min(ms, 150) : ms));
  const linkBook = (html) => html.split('{book}').join(`<a href="book.html">${C.bookLink || 'Book'}</a>`);
  let queue = Promise.resolve();
  const bot = (html, think = 1100) => {
    queue = queue.then(async () => {
      const t = document.createElement('div'); t.className = 'typing'; t.innerHTML = '<i></i><i></i><i></i>';
      status.textContent = 'typing…'; body.appendChild(t); scrollDown();
      await wait(think);
      t.remove(); status.textContent = 'AI assistant · online';
      say('in', linkBook(html));
    });
    return queue;
  };
  const me = (text, delay = 900) => { queue = queue.then(async () => { await wait(delay); say('out', esc(text)); }); return queue; };
  const answer = (text) => {
    for (const [re, reply] of C.replies) if (new RegExp(re, 'i').test(text)) return reply;
    return C.fallback;
  };
  let played = false;
  const playDemo = () => {
    played = true;
    bot(C.hello, 700);
    C.demo.forEach(([who, text]) => (who === 'me' ? me(text, 1300) : bot(text, 1500)));
  };
  const setChat = (open) => {
    wa.classList.toggle('is-open', open);
    fab.setAttribute('aria-expanded', String(open));
    fab.classList.add('is-read');
    if (open && !played) playDemo();
    if (open && matchMedia('(hover: hover) and (pointer: fine)').matches) setTimeout(() => $('input', wa).focus({ preventScroll: true }), 400);
  };
  $$('[data-wa-open]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); setChat(!wa.classList.contains('is-open')); }));
  $('[data-wa-close]', wa).addEventListener('click', () => { setChat(false); fab.focus(); });

  /* the chat button can be held and dragged anywhere up or down either edge; on release it snaps to the nearer side
     and remembers the spot (this browser only). A plain tap still opens the chat. */
  (() => {
    const KEY = 'bk-fab-spot';
    const EDGE = 14;
    let drag = null; let justDragged = false; let holdTimer = 0;
    const bounds = () => {
      const s = fab.offsetWidth; const navH = 84;
      const dockH = innerWidth < 640 ? 96 : 24;
      return { s, minY: navH, maxY: Math.max(navH, innerHeight - dockH - s) };
    };
    const put = (x, y) => { fab.style.translate = `${Math.round(x)}px ${Math.round(y)}px`; };
    const apply = (spot, instant) => {
      if (!spot) return;
      if (instant) fab.style.transition = 'none'; // no glide across the screen on load or resize
      const { s, minY, maxY } = bounds();
      const y = Math.min(maxY, Math.max(minY, spot.y * innerHeight));
      fab.classList.add('is-moved');
      document.body.classList.toggle('fab-left', spot.side === 'left');
      put(spot.side === 'left' ? EDGE : innerWidth - s - EDGE, y);
      if (instant) { void fab.offsetWidth; fab.style.transition = ''; }
    };
    let saved = store.get(KEY, null);
    apply(saved, true);
    addEventListener('resize', () => apply(saved, true));
    const start = (e) => {
      const r = fab.getBoundingClientRect();
      drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, moving: false };
      holdTimer = setTimeout(() => { if (drag) begin(); }, 280); // holding still also picks it up
    };
    const begin = () => {
      drag.moving = true;
      try { fab.setPointerCapture(drag.id); } catch { /* not a live pointer: dragging still works while over the button */ }
      fab.classList.add('is-moved', 'is-dragging');
      navigator.vibrate?.(8);
    };
    fab.addEventListener('pointerdown', (e) => { if (e.button === 0) start(e); });
    fab.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moving && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) { clearTimeout(holdTimer); begin(); }
      if (!drag.moving) return;
      e.preventDefault();
      const { s } = bounds();
      put(Math.min(innerWidth - s, Math.max(0, e.clientX - drag.dx)), Math.min(innerHeight - s, Math.max(0, e.clientY - drag.dy)));
    });
    const end = (e) => {
      clearTimeout(holdTimer);
      if (!drag || (e && e.pointerId !== drag.id)) return;
      const moved = drag.moving; drag = null;
      fab.classList.remove('is-dragging');
      if (!moved) return;
      justDragged = true; setTimeout(() => { justDragged = false; }, 50);
      const r = fab.getBoundingClientRect();
      saved = { side: r.left + r.width / 2 < innerWidth / 2 ? 'left' : 'right', y: r.top / innerHeight };
      store.set(KEY, saved);
      apply(saved);
    };
    fab.addEventListener('pointerup', end);
    fab.addEventListener('pointercancel', end);
    fab.addEventListener('click', (e) => { if (justDragged) { e.stopImmediatePropagation(); e.preventDefault(); } }, true); // a drag is not a tap
  })();
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && wa.classList.contains('is-open')) setChat(false); });
  const send = (text) => { text = text.trim().slice(0, 300); if (!text) return; me(text, 0); bot(answer(text), 1200); };
  $('[data-wa-form]', wa).addEventListener('submit', (e) => { e.preventDefault(); const i = $('input', wa); send(i.value); i.value = ''; });
  $$('[data-wa-quick] button', wa).forEach((b) => b.addEventListener('click', () => send(b.textContent)));

  /* ---------- phone keyboard: hide the dock and the chat button while typing; the open chat fills what the keyboard leaves ---------- */
  const typeable = 'input:not([type]), input[type="text"], input[type="tel"], input[type="email"], input[type="search"], input[type="number"], textarea';
  document.addEventListener('focusin', (e) => { if (e.target.matches && e.target.matches(typeable)) document.documentElement.classList.add('is-typing'); });
  document.addEventListener('focusout', (e) => { if (e.target.matches && e.target.matches(typeable)) document.documentElement.classList.remove('is-typing'); });
  const vv = window.visualViewport;
  if (wa && vv) {
    const phone = matchMedia('(max-width: 639px)');
    const fit = () => {
      const el = document.activeElement;
      const typing = phone.matches && wa.classList.contains('is-open') && wa.contains(el) && el.matches(typeable);
      if (typing) {
        wa.style.top = `${Math.round(vv.offsetTop) + 8}px`;
        wa.style.bottom = 'auto';
        wa.style.height = `${Math.round(vv.height) - 16}px`;
        scrollDown();
      } else { wa.style.top = ''; wa.style.bottom = ''; wa.style.height = ''; }
    };
    vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit);
    wa.addEventListener('focusin', () => setTimeout(fit, 60));
    wa.addEventListener('focusout', () => setTimeout(fit, 60));
  }

  /* ---------- logo intro (first visit per tab): the circle is drawn and the name written out in real time,
     then the dark screen fades while the logo flies to its own place in the bar ---------- */
  const intro = $('.intro');
  const root = document.documentElement;
  const navLogo = $('.nav .logo');
  if (intro && navLogo && root.classList.contains('is-intro')) {
    clearTimeout(window.__introT);
    const bg = $('.intro__bg', intro);
    const finish = () => { if (!intro.isConnected) return; root.classList.remove('is-intro', 'intro-hold'); intro.remove(); dispatchEvent(new Event('intro:done')); };
    // a copy of the bar's logo, keeping only what the bar shows at this screen size
    const clone = navLogo.cloneNode(true);
    const orig = [navLogo, ...navLogo.querySelectorAll('*')];
    const copy = [clone, ...clone.querySelectorAll('*')];
    orig.forEach((el, i) => { if (getComputedStyle(el).display === 'none') copy[i].remove(); });
    clone.removeAttribute('href'); clone.removeAttribute('aria-label'); clone.tabIndex = -1;
    clone.classList.add('intro__logo');
    // every letter becomes its own span, written one after another
    const split = (el, start, rate) => {
      if (!el) return start;
      let t = start;
      [...el.childNodes].forEach((node) => {
        if (node.nodeType !== 3) return;
        const frag = document.createDocumentFragment();
        [...node.textContent].forEach((ch) => {
          if (ch === ' ') { frag.append(' '); t += rate * 0.6; return; }
          const s = document.createElement('span');
          s.className = 'intro__ch'; s.textContent = ch; s.style.setProperty('--d', `${t.toFixed(3)}s`);
          frag.append(s); t += rate;
        });
        node.replaceWith(frag);
      });
      return t;
    };
    const mark = $('.logo__mark', clone);
    const ini = document.createElement('span'); ini.className = 'intro__ini'; ini.textContent = mark.textContent; mark.replaceChildren(ini);
    split(ini, 0.85, 0.12);
    mark.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19.5" pathLength="1"/></svg><i class="intro__pen"></i>');
    let endT = split($('.logo__name b', clone), 1.35, 0.085);
    endT = split($('.logo__name small', clone), endT + 0.15, 0.04);
    intro.append(clone);

    const timers = [];
    let flying = false;
    const fly = () => {
      if (flying || !intro.classList.contains('is-drawing')) return;
      flying = true; timers.forEach(clearTimeout);
      root.classList.remove('intro-hold');
      intro.classList.add('is-flying');
      clone.style.setProperty('--ink-c', getComputedStyle(navLogo).color);
      const move = clone.animate([{ transform: clone.style.transform }, { transform: 'none' }], { duration: 1600, easing: 'cubic-bezier(.65, 0, .2, 1)', fill: 'forwards' });
      const fade = bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 2000, delay: 250, easing: 'cubic-bezier(.45, 0, .25, 1)', fill: 'forwards' });
      Promise.all([move.finished, fade.finished]).then(finish, finish);
      setTimeout(finish, 3000);
    };
    // the intro is also the loading screen: the logo only flies once the page has loaded (12 s at most),
    // with a hairline under the logo showing how far along it is
    const bar = document.createElement('i'); bar.className = 'intro__load'; intro.append(bar);
    let written = false, loaded = false, readyN = 0;
    const assets = [...document.querySelectorAll('img:not([loading="lazy"]):not([data-src])')];
    const total = assets.length + 2; // + fonts + the page's load event
    const check = () => { if (written && loaded) fly(); };
    const tick = () => { readyN++; bar.style.setProperty('--p', Math.min(1, readyN / total).toFixed(3)); if (readyN >= total) { loaded = true; check(); } };
    assets.forEach((el) => {
      if (el.complete) { tick(); return; }
      let once = false; const f = () => { if (!once) { once = true; tick(); } };
      el.addEventListener('load', f); el.addEventListener('error', f);
    });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(tick);
    if (document.readyState === 'complete') tick(); else addEventListener('load', tick, { once: true });
    setTimeout(() => { loaded = true; check(); }, 12000);
    const start = () => {
      const r = navLogo.getBoundingClientRect();
      clone.style.left = `${r.left}px`; clone.style.top = `${r.top}px`;
      const w = clone.getBoundingClientRect().width || r.width, h = r.height;
      const k = Math.min(innerWidth < 640 ? 2 : 2.7, (innerWidth * 0.84) / w);
      // 5% above the middle of the screen: dead centre looked low on phones
      clone.style.transform = `translate(${(innerWidth - w * k) / 2 - r.left}px, ${(innerHeight - h * k) / 2 - innerHeight * 0.05 - r.top}px) scale(${k})`;
      intro.classList.add('is-drawing');
      timers.push(setTimeout(() => { written = true; check(); }, (endT + 0.9) * 1000));
    };
    intro.addEventListener('pointerdown', fly);
    addEventListener('keydown', fly, { once: true });
    Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))])
      .then(() => requestAnimationFrame(start));
  }

  /* ---------- the chat button's mascot waves now and then, with an "Ask me anything!" bubble ---------- */
  if (fab && $('.mascot', fab)) {
    const busy = () => document.hidden || fab.getAttribute('aria-expanded') === 'true' || fab.classList.contains('is-dragging')
      || root.classList.contains('is-intro') || document.body.classList.contains('menu-open') || root.classList.contains('is-typing');
    let waveT;
    const wave = () => {
      if (busy() || fab.classList.contains('is-waving')) return false;
      fab.classList.add('is-waving');
      clearTimeout(waveT); waveT = setTimeout(() => fab.classList.remove('is-waving'), 3600);
      return true;
    };
    const firstWave = () => { if (!wave()) setTimeout(firstWave, 1000); };
    setTimeout(firstWave, 2200);
    setInterval(wave, 15000);
    fab.addEventListener('mouseenter', wave);
    fab.addEventListener('click', () => { fab.classList.remove('is-waving'); clearTimeout(waveT); });
  }

  /* the map: a saved screenshot until the visitor taps it. The tap is their consent: the live Google map loads
     (Google then gets their IP and may set cookies) and the choice is remembered until they turn it off below the map. */
  const MAPS = 'bk-maps';
  const mapsOk = () => { try { return localStorage.getItem(MAPS) === '1'; } catch { return false; } };
  const liveMap = (box, focus) => {
    const f = document.createElement('iframe');
    f.title = box.dataset.mapTitle;
    f.src = box.dataset.mapSrc;
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    box.replaceChildren(f);
    const note = box.parentElement.querySelector('[data-map-note]');
    if (note) {
      note.textContent = 'The live map is on, so some information is shared with Google. ';
      const off = document.createElement('button');
      off.type = 'button'; off.textContent = 'Turn it off';
      off.addEventListener('click', () => { try { localStorage.setItem(MAPS, '0'); } catch { /* ignore */ } location.reload(); });
      note.append(off);
    }
    if (focus) f.focus();
  };
  $$('[data-map-src]').forEach((box) => {
    if (mapsOk()) { liveMap(box, false); return; }
    const btn = box.querySelector('[data-map-load]');
    if (btn) btn.addEventListener('click', () => { try { localStorage.setItem(MAPS, '1'); } catch { /* private mode: loads this time only */ } liveMap(box, true); });
  });

  /* ---------- keyboard glide (28 Nov 2026) ----------
     The browser's own arrow-key scroll moves 40px and stops, so on a laptop the page steps along like a text document.
     - a tap of Up/Down glides 140px; Page Up/Down and Space glide most of a screen; Home/End glide to the ends;
     - holding Up/Down builds up speed, then eases to a stop when the key comes up;
     - forms, the chat, the menu and anything with its own scroll keep the browser's keys;
     - people who ask their device for less motion get the browser's normal scroll, untouched. */
  if (!reduced) {
    const busy = () => document.body.classList.contains('is-locked') || document.body.classList.contains('menu-open') || $('.wa.is-open');
    const ownKeys = (el) => {
      for (let n = el; n && n !== document.body && n !== root; n = n.parentElement) {
        if (n.matches('input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="listbox"], [role="slider"], audio, video, iframe')) return true;
        const oy = getComputedStyle(n).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) return true;
      }
      return false;
    };
    const max = () => root.scrollHeight - innerHeight;
    let pos = scrollY, target = scrollY, held = 0, heldAt = 0, raf = 0, last = 0;
    const frame = (t) => {
      const dt = Math.min(48, t - (last || t)); last = t;
      if (held) {
        const speed = Math.min(1300, 650 + (t - heldAt) * 1.4); // px a second: starts brisk, builds while the key is held
        target = Math.max(0, Math.min(max(), target + held * speed * dt / 1000));
      }
      pos += (target - pos) * (1 - Math.pow(1 - 0.16, dt / 16.67)); // ease towards the target, the same at 60 or 120 Hz
      if (Math.abs(target - pos) < 0.5 && !held) pos = target;
      window.scrollTo({ top: pos, behavior: 'instant' });
      if (pos !== target || held) raf = requestAnimationFrame(frame); else { raf = 0; last = 0; }
    };
    const glideBy = (dy) => {
      if (!raf) { pos = scrollY; target = scrollY; }
      target = Math.max(0, Math.min(max(), target + dy));
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; held = 0; pos = target = scrollY; };
    addEventListener('keydown', (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || busy() || ownKeys(document.activeElement)) return;
      const page = innerHeight * 0.85;
      let dy = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        if (e.repeat) { if (held !== dir) { held = dir; heldAt = performance.now(); if (!raf) { pos = target = scrollY; raf = requestAnimationFrame(frame); } } return; }
        dy = dir * 140;
      } else if (e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) dy = page;
      else if (e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) dy = -page;
      else if (e.key === 'Home') dy = -scrollY - 1e6;
      else if (e.key === 'End') dy = 1e6;
      if (dy === null) return;
      if (e.key === ' ' && document.activeElement?.matches('button, summary, a[href], [role="button"]')) return; // Space presses buttons
      e.preventDefault();
      glideBy(dy);
    });
    addEventListener('keyup', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') held = 0; });
    addEventListener('blur', () => { held = 0; });
    // the wheel, a touch, a drag on the scrollbar or a tap on a link takes over at once
    ['wheel', 'touchstart', 'pointerdown'].forEach((t) => addEventListener(t, () => { if (raf) stop(); }, { passive: true }));
  }
})();
