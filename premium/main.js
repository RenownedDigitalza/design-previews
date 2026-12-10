(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const nav = $('#nav');
  const dock = $('#dock');
  const hero = $('.hero');
  const bot = JSON.parse($('#bot').textContent);

  $$('[data-year]').forEach((y) => { y.textContent = new Date().getFullYear(); });

  const framed = !!hero && document.body.classList.contains('framed');
  let heroH = hero ? hero.offsetHeight : 0;
  if (hero) new ResizeObserver(() => { heroH = hero.offsetHeight; }).observe(hero);
  const onScroll = () => {
    const solid = !hero || scrollY > heroH - 90;
    if (framed) {
      if (solid) nav.classList.add('is-solid');
      else if (scrollY <= 1) nav.classList.remove('is-solid');
    } else nav.classList.toggle('is-solid', solid);
    nav.classList.toggle('is-scrolled', scrollY > 8);
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  addEventListener('load', onScroll);

  let pastHero = !hero, bookBox = false;
  const setDock = () => { document.body.classList.toggle('past-hero', pastHero); dock?.classList.toggle('is-on', pastHero && !bookBox); };
  const boxes = $$('.agent, .cta .band');
  if (boxes.length && dock) {
    const seen = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((x) => (x.isIntersecting ? seen.add(x.target) : seen.delete(x.target)));
      bookBox = seen.size > 0; setDock();
    }, { rootMargin: '-120px 0px -120px 0px' });
    boxes.forEach((b) => io.observe(b));
  }
  if (hero) new IntersectionObserver(([x]) => { pastHero = !x.isIntersecting; setDock(); }, { threshold: 0.15 }).observe(hero);
  else addEventListener('scroll', () => { pastHero = scrollY > 420; setDock(); }, { passive: true });

  if (matchMedia('(pointer: coarse)').matches) document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href^="https://wa.me/"]');
    if (a) { ev.preventDefault(); location.href = a.href; }
  });
  if (matchMedia('(pointer: coarse)').matches) {
    const typing = (el) => el?.matches?.('input:not([type="checkbox"]):not([type="radio"]), textarea, select') && !el.closest('#wa-chat');
    addEventListener('focusin', (ev) => {
      if (!typing(ev.target)) return;
      root.classList.add('is-typing');
      let done = false;
      const centre = () => {
        if (done || document.activeElement !== ev.target) return;
        done = true;
        const r = ev.target.getBoundingClientRect(), vv = visualViewport;
        scrollBy({ top: r.top + r.height / 2 - (vv.offsetTop + vv.height / 2), behavior: 'smooth' });
      };
      visualViewport.addEventListener('resize', centre, { once: true });
      setTimeout(centre, 400);
    });
    addEventListener('focusout', () => setTimeout(() => { if (!typing(document.activeElement)) root.classList.remove('is-typing'); }, 50));
  }

  const sheet = $('#sheet');
  const openBtn = $('[data-menu-open]');
  const isOpen = () => sheet.classList.contains('is-open');
  const placeSheet = () => {
    const r = openBtn.getBoundingClientRect();
    sheet.style.top = `${Math.round(r.bottom + 10)}px`;
    sheet.style.right = `${Math.max(12, Math.round(innerWidth - r.right))}px`;
  };
  const setMenu = (open) => {
    if (open) placeSheet();
    sheet.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    openBtn.setAttribute('aria-label', open ? 'Close the menu' : 'Open the menu');
    $('use', openBtn).setAttribute('href', open ? '#close' : '#menu');
    if (!open && sheet.contains(document.activeElement)) openBtn.focus({ preventScroll: true });
  };
  openBtn.addEventListener('click', () => setMenu(!isOpen()));
  $$('[data-menu-link]', sheet).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (x) => { if (x.key === 'Escape' && isOpen()) setMenu(false); });
  document.addEventListener('click', (x) => { if (isOpen() && !sheet.contains(x.target) && !openBtn.contains(x.target)) setMenu(false); });
  addEventListener('scroll', () => { if (isOpen()) placeSheet(); }, { passive: true });
  addEventListener('resize', () => { if (isOpen()) placeSheet(); });

  $$('.btn--glow').forEach((b) => b.insertAdjacentHTML('afterbegin', '<span class="glow-run" aria-hidden="true"></span>'));
  $$('.strip__track').forEach((track) => {
    [...track.children].forEach((chip) => { const c = chip.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
  });

  const notch = $('[data-notch]');
  const sizeNotch = () => {
    if (!notch || !framed) return;
    const hr = hero.getBoundingClientRect();
    const top0 = hr.top + scrollY;
    const lr = $('.nav .logo').getBoundingClientRect();
    const pr = $('[data-open-hours] summary').getBoundingClientRect();
    const wide = innerWidth >= 640;
    const w = Math.max(lr.right - hr.left, wide ? pr.right - hr.left : 0) + 18;
    const h = (wide ? pr.bottom + scrollY - top0 : lr.bottom - top0) + 14;
    notch.style.setProperty('--notch-w', `${Math.round(w)}px`);
    notch.style.setProperty('--notch-h', `${Math.round(h)}px`);
  };
  const sizeCut = () => { const cut = $('.framed .hero__cut'); if (!cut) return; hero.style.setProperty('--cut-w', `${cut.offsetWidth}px`); hero.style.setProperty('--cut-h', `${cut.offsetHeight}px`); };
  addEventListener('resize', () => { sizeNotch(); sizeCut(); });
  document.fonts.ready.then(() => { sizeNotch(); sizeCut(); });

  const hoursBox = $('[data-open-hours]');
  if (hoursBox) {
    const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-ZA', { timeZone: 'Africa/Johannesburg', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    const dow = DAY.indexOf(parts.weekday.slice(0, 3));
    const hr = +parts.hour + +parts.minute / 60;
    const today = bot.open[dow];
    const open = today && hr >= today[0] && hr < today[1];
    const hh = (n) => `${String(n).padStart(2, '0')}:00`;
    let text;
    if (open) text = `Open now · until ${hh(today[1])}`;
    else if (today && hr < today[0]) text = `Closed · opens ${hh(today[0])}`;
    else { let d = dow; do { d = (d + 1) % 7; } while (!bot.open[d]); text = `Closed · opens ${DAY[d]} ${hh(bot.open[d][0])}`; }
    $('[data-open-status]', hoursBox).textContent = text;
    hoursBox.classList.toggle('is-open', !!open);
    $$('[data-days]', hoursBox).forEach((row) => row.classList.toggle('is-today', row.dataset.days.split(',').includes(String(dow))));
    sizeNotch();
  }

  const ready = (im) => {
    if (!im.getAttribute('src') && im.dataset.src) { im.srcset = im.dataset.srcset; im.src = im.dataset.src; }
    im.loading = 'eager';
    return im.decode().catch(() => {});
  };
  const swipe = (el, prev, next) => {
    let x0 = null, y0 = 0, t0 = 0, moved = false;
    const skip = (t) => t.closest('button, summary, details, .hero__cut, .open, .hero__actions, .hero__meta');
    const start = (x, y, t) => { if (skip(t)) { x0 = null; return; } x0 = x; y0 = y; t0 = performance.now(); moved = false; };
    const move = (x) => { if (x0 !== null && Math.abs(x - x0) > 8) moved = true; };
    const end = (x, y) => {
      if (x0 === null) return;
      const dx = x - x0, dy = y - y0; x0 = null;
      const quick = performance.now() - t0 < 250;
      if ((Math.abs(dx) > 30 || (quick && Math.abs(dx) > 12)) && Math.abs(dx) > Math.abs(dy) * (quick ? 0.8 : 1)) (dx < 0 ? next : prev)();
    };
    el.addEventListener('touchstart', (x) => { if (x.touches.length === 1) start(x.touches[0].clientX, x.touches[0].clientY, x.target); else x0 = null; }, { passive: true });
    el.addEventListener('touchmove', (x) => move(x.touches[0].clientX), { passive: true });
    el.addEventListener('touchend', (x) => end(x.changedTouches[0].clientX, x.changedTouches[0].clientY), { passive: true });
    el.addEventListener('touchcancel', () => { x0 = null; }, { passive: true });
    el.addEventListener('pointerdown', (x) => { if (x.pointerType !== 'touch' && x.button === 0) start(x.clientX, x.clientY, x.target); });
    el.addEventListener('pointermove', (x) => { if (x.pointerType !== 'touch') move(x.clientX); });
    el.addEventListener('pointerup', (x) => { if (x.pointerType !== 'touch') end(x.clientX, x.clientY); });
    el.addEventListener('click', (x) => { if (moved) { x.preventDefault(); x.stopPropagation(); moved = false; } }, true);
    el.addEventListener('dragstart', (x) => x.preventDefault());
  };
  const runShow = (box, imgs, dashes, cap, every) => {
    const N = imgs.length, at = (n) => ((n % N) + N) % N;
    let i = 0, goal = 0, on = true, busy = false, seq = 0, timer = 0, manualT = 0, all = false;
    const mark = () => {
      dashes.forEach((d, k) => { d.classList.toggle('is-done', k < i); d.classList.remove('is-on'); });
      if (dashes[i]) { void dashes[i].offsetWidth; dashes[i].classList.add('is-on'); }
      if (cap) cap.textContent = imgs[i].dataset.cap;
    };
    const neighbours = () => { ready(imgs[at(i + 1)]); ready(imgs[at(i - 1)]); };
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
    const loop = () => { clearTimeout(timer); if (!reduced) timer = setTimeout(() => { if (on && !document.hidden) show(goal + 1); loop(); }, every); };
    const byHand = (d) => {
      box.classList.add('is-manual'); clearTimeout(manualT); manualT = setTimeout(() => box.classList.remove('is-manual'), 1600);
      if (!all) { all = true; imgs.forEach(ready); }
      show(goal + d); loop();
    };
    mark();
    swipe(box, () => byHand(-1), () => byHand(1));
    neighbours();
    if (reduced) return;
    new IntersectionObserver(([x]) => { on = x.isIntersecting; box.classList.toggle('is-paused', !on); }).observe(box);
    loop();
  };
  $$('[data-show]').forEach((band) => runShow(band, $$('.show__img', band), $$('.show__bar i', band), $('[data-show-cap]', band), 3500));
  const heroShow = $('[data-hero-show]');
  if (heroShow && !reduced) {
    const bar = $('[data-hero-bar]');
    let begun = false;
    const begin = () => {
      if (begun) return; begun = true;
      const imgs = $$('.hero__slide', heroShow);
      ready(imgs[0]).then(() => {
        imgs[0].classList.add('is-on');
        bar.classList.add('is-on');
        runShow(hero, imgs, $$('i', bar), null, 6000);
      });
    };
    if (root.classList.contains('is-intro')) addEventListener('intro:done', () => setTimeout(begin, 1200), { once: true });
    else setTimeout(begin, 1500);
  }

  $$('[data-prev], [data-next]').forEach((b) => {
    const rail = $(`#${b.dataset.prev || b.dataset.next}`);
    b.addEventListener('click', () => {
      const card = rail.firstElementChild;
      const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 16) : rail.clientWidth;
      rail.scrollBy({ left: b.dataset.prev ? -step : step, behavior: reduced ? 'auto' : 'smooth' });
    });
  });
  const pagers = $$('.pager');
  const fitPagers = () => pagers.forEach((p) => { const rail = $(`#${$('[data-next]', p).dataset.next}`); p.hidden = rail.scrollWidth <= rail.clientWidth + 4; });
  fitPagers(); addEventListener('resize', fitPagers); addEventListener('load', fitPagers);

  const book = $('[data-book]');
  if (book) {
    const panels = $$('[data-step]', book), stepper = $$('[data-stepper] li'), done = $('[data-step="done"]');
    const whenBox = $('#d-when'), sumImg = $('[data-sum-img]');
    const svc = () => $('input[name="service"]:checked', book);
    const pre = new URLSearchParams(location.search).get('s');
    const preBox = pre && $(`input[name="service"][value="${CSS.escape(pre)}"]`, book);
    if (preBox) preBox.checked = true;
    const sumSvc = () => { const s = svc(); $('[data-sum-service]').textContent = s.dataset.name; sumImg.src = s.dataset.img; };
    sumSvc();
    book.addEventListener('change', (x) => { if (x.target.name === 'service') sumSvc(); });
    whenBox.addEventListener('input', () => { $('[data-sum-when]').textContent = whenBox.value.trim() || 'You’ll tell us'; });
    let step = 1;
    const show = (n) => {
      step = n;
      panels.forEach((p) => { p.hidden = +p.dataset.step !== n; });
      stepper.forEach((li, k) => { li.classList.toggle('is-now', k + 1 === n); li.classList.toggle('is-done', k + 1 < n); });
      $('[data-stepper]').scrollIntoView({ block: 'start', behavior: 'instant' });
      if (n === 2) setTimeout(() => whenBox.focus({ preventScroll: true }), 60);
    };
    $('[data-bk-next]', book).addEventListener('click', () => show(2));
    $('[data-bk-back]', book).addEventListener('click', () => show(1));
    const photo = $('[data-bk-photo]', book);
    if (photo) {
      const thumb = $('[data-bk-thumb]', book), fileName = $('[data-bk-file]', book);
      photo.addEventListener('change', () => {
        const f = photo.files[0];
        if (thumb.src) URL.revokeObjectURL(thumb.src);
        thumb.hidden = !f;
        if (f) thumb.src = URL.createObjectURL(f); else thumb.removeAttribute('src');
        fileName.textContent = f ? f.name : 'Choose a photo';
      });
    }
    book.addEventListener('submit', (x) => {
      x.preventDefault();
      if (step === 1) { show(2); return; }
      const name = $('#d-name'), phone = $('#d-phone');
      const okName = name.value.trim().length > 1, okPhone = phone.value.replace(/\D/g, '').length >= 10;
      [[name, okName], [phone, okPhone]].forEach(([f, ok]) => { f.setAttribute('aria-invalid', String(!ok)); $(`#${f.id}-err`).hidden = ok; });
      if (!okName || !okPhone) { (okName ? phone : name).focus(); return; }
      const f = new FormData(book), when = whenBox.value.trim(), hasPhoto = !!photo?.files[0];
      const msg = [`Hi ${book.dataset.biz}, I'd like to book a free site visit: ${svc().dataset.name}`, `Day and time: ${when || 'please suggest one'}`, `Name: ${f.get('name').trim()}`, `Phone: ${f.get('phone').trim()}`, f.get('email').trim() && `Email: ${f.get('email').trim()}`, f.get('note').trim() && `${photo ? 'Special request' : 'Note'}: ${f.get('note').trim()}`, hasPhoto && 'I’ll send a photo of the site in this chat.'].filter(Boolean).join('\n');
      $('[data-bk-wa]', done).href = `https://wa.me/${book.dataset.wa}?text=${encodeURIComponent(msg)}`;
      const list = $('[data-done-list]', done);
      list.replaceChildren(...[[$('[data-sum-service]').previousElementSibling.textContent, svc().dataset.name], ['When', when || 'We’ll suggest a time'], ['Name', f.get('name').trim()], ['Phone', f.get('phone').trim()]].map(([k, v]) => {
        const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = k; dd.textContent = v; d.append(dt, dd); return d;
      }));
      $('[data-bk-photo-note]', done).hidden = !hasPhoto;
      book.hidden = true;
      stepper.forEach((li) => { li.classList.remove('is-now'); li.classList.add('is-done'); });
      done.hidden = false;
      done.scrollIntoView({ block: 'start', behavior: 'instant' });
      done.focus({ preventScroll: true });
    });
  }

  const wa = $('#wa-chat'), fab = $('[data-chat-open]');
  const body = $('[data-wa-body]', wa), status = $('[data-wa-status]', wa), quick = $('[data-wa-quick]', wa), input = $('input', wa);
  const time = () => new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });
  const scrollDown = () => { body.scrollTop = body.scrollHeight; };
  const say = (who, text, links = []) => {
    const m = document.createElement('div');
    m.className = `msg msg--${who}`;
    m.append(text);
    if (links.length) {
      const row = document.createElement('div'); row.className = 'msg__links';
      links.forEach(([label, href, main]) => {
        const a = document.createElement('a'); a.textContent = label; a.href = href;
        if (main) a.className = 'is-main';
        if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
        row.append(a);
      });
      m.append(row);
    }
    const t = document.createElement('time'); t.textContent = time(); m.append(t);
    body.append(m); scrollDown();
  };
  let queue = Promise.resolve();
  const reply = (text, links) => {
    queue = queue.then(async () => {
      const t = document.createElement('div'); t.className = 'typing'; t.innerHTML = '<i></i><i></i><i></i>';
      status.textContent = 'typing…'; body.append(t); scrollDown();
      await new Promise((r) => setTimeout(r, reduced ? 150 : 700));
      t.remove(); status.textContent = 'Quick answers · replies instantly';
      say('in', text, links);
    });
  };
  const book1 = ['Book a free site visit', 'book.html', true];
  const human = () => reply(`Happy to put you through. WhatsApp ${bot.whatsapp} or call ${bot.phone}, and the studio replies the same working day.`, [['WhatsApp us', `https://wa.me/${bot.wa}`, true], ['Call', `tel:${bot.tel}`]]);
  const what = () => reply(`We design and build:\n${bot.services.map((s) => `• ${s.name}: ${s.line}`).join('\n')}`, bot.services.map((s) => [s.name, `${s.slug}.html`]));
  const prices = () => reply(`Our starting prices:\n${bot.services.map((s) => `${s.name}: ${s.price}`).join('\n')}\nYou get one fixed price after the free site visit.`, [book1]);
  const soon = () => { const b = bot.booking; reply(`${b.text}${b.custom ? `\nWe also take on: ${b.customWork.charAt(0).toLowerCase()}${b.customWork.slice(1)}` : ''}\nHow long the work takes:\n${bot.services.map((s) => `${s.name}: ${s.time}`).join('\n')}`, [book1]); };
  const hoursMsg = () => reply(`Studio hours:\n${bot.hours.join('\n')}`);
  const bookMsg = () => reply('Easy. Pick what you need, tell us when suits you, and we’ll confirm the site visit on WhatsApp. It’s free, with no obligation.', bot.services.map((s, i) => [s.name, `book.html?s=${s.slug}`, i === 0]));
  const chips = [['What do you build?', what], ['Prices', prices], ['How soon can you start?', soon], ['Studio hours', hoursMsg], ['Book a site visit', bookMsg], ['Talk to a person', human]];
  chips.forEach(([label, fn]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.addEventListener('click', () => { say('out', label); fn(); });
    quick.append(b);
  });
  const words = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 3);
  const answer = (text) => {
    const q = text.toLowerCase();
    const svc = bot.services.find((s) => words(s.name).some((w) => q.includes(w.replace(/s$/, ''))));
    if (/price|cost|how much|fee|charge|rand|budget|\br\d/.test(q)) return prices();
    if (/how (long|soon|fast|quick)|turnaround|start|ready|earliest|ahead|notice|today|tomorrow|wait|custom|special|heritage|steep|off.?grid|solar|studio room/.test(q)) return soon();
    if (/open|hour|close|weekend|sunday|saturday/.test(q) && !svc) return hoursMsg();
    if (/book|appointment|site visit|visit|quote|meet/.test(q)) {
      if (!svc) return bookMsg();
      return reply(`I can book a free site visit for ${svc.name.toLowerCase()}.`, [[`Book: ${svc.name}`, `book.html?s=${svc.slug}`, true]]);
    }
    if (/person|human|call|whatsapp|speak|talk/.test(q)) return human();
    if (/what do you|services|build|offer/.test(q) && !svc) return what();
    let best = null, score = 0;
    const qw = new Set(words(q));
    bot.faq.forEach((f) => { const s = words(f.q + ' ' + f.a).filter((w) => qw.has(w)).length; if (s > score) { score = s; best = f; } });
    if (best && score >= 1) return reply(best.a);
    if (svc) return reply(`${svc.name}: ${svc.line}\n${svc.price}, ${svc.time}.`, [[`Book: ${svc.name}`, `book.html?s=${svc.slug}`, true], ['More about it', `${svc.slug}.html`]]);
    if (/^(hi|hello|hey|morning|afternoon|howzit)\b/.test(q)) return reply(`Hi! Ask me about ${bot.menu}, prices or how soon we can start, or book a free site visit.`);
    if (/thank|great|perfect|cool|sharp/.test(q)) return reply('You’re welcome! Anything else, just ask.');
    reply(`I’m not sure about that one, but the team will know. WhatsApp ${bot.whatsapp} or call ${bot.phone}.`, [['WhatsApp us', `https://wa.me/${bot.wa}`, true]]);
  };
  let started = false;
  const setChat = (open) => {
    wa.classList.toggle('is-open', open);
    fab.setAttribute('aria-expanded', String(open));
    if (open && !started) { started = true; reply(`Hi, I’m the ${bot.name} assistant. I can tell you about ${bot.menu} and prices, answer questions, or book you a free site visit.`); }
    if (open && matchMedia('(hover: hover) and (pointer: fine)').matches) setTimeout(() => input.focus({ preventScroll: true }), 300);
  };
  $('[data-wa-close]', wa).addEventListener('click', () => { setChat(false); fab.focus(); });
  document.addEventListener('keydown', (x) => { if (x.key === 'Escape' && wa.classList.contains('is-open')) setChat(false); });
  $('[data-wa-form]', wa).addEventListener('submit', (x) => { x.preventDefault(); const t = input.value.trim(); if (!t) return; input.value = ''; say('out', t); answer(t); });

  const SPOT = 'chat-fab-spot';
  let spot = null, drag = null, moved = false;
  const place = () => {
    if (!spot) return;
    const w = fab.offsetWidth, h = fab.offsetHeight;
    fab.style.left = `${Math.max(4, Math.min(innerWidth - w - 4, spot.x * innerWidth))}px`;
    fab.style.top = `${Math.max(70, Math.min(innerHeight - h - 4, spot.y * innerHeight))}px`;
    fab.style.right = 'auto'; fab.style.bottom = 'auto';
  };
  try { spot = JSON.parse(localStorage.getItem(SPOT)); } catch { spot = null; }
  place();
  addEventListener('resize', place);
  fab.addEventListener('pointerdown', (x) => {
    const r = fab.getBoundingClientRect();
    drag = { x: x.clientX, y: x.clientY, dx: x.clientX - r.left, dy: x.clientY - r.top, w: r.width, h: r.height };
    moved = false;
    fab.setPointerCapture(x.pointerId);
  });
  fab.addEventListener('pointermove', (x) => {
    if (!drag) return;
    if (!moved && Math.hypot(x.clientX - drag.x, x.clientY - drag.y) < 8) return;
    moved = true;
    fab.classList.add('is-dragging');
    fab.style.left = `${Math.max(4, Math.min(innerWidth - drag.w - 4, x.clientX - drag.dx))}px`;
    fab.style.top = `${Math.max(70, Math.min(innerHeight - drag.h - 4, x.clientY - drag.dy))}px`;
    fab.style.right = 'auto'; fab.style.bottom = 'auto';
  });
  const drop = () => {
    if (!drag) return;
    if (moved) {
      const r = fab.getBoundingClientRect();
      fab.classList.remove('is-dragging');
      spot = { x: +(r.left / innerWidth).toFixed(4), y: +(r.top / innerHeight).toFixed(4) };
      try { localStorage.setItem(SPOT, JSON.stringify(spot)); } catch { }
    }
    drag = null;
  };
  fab.addEventListener('pointerup', drop);
  fab.addEventListener('pointercancel', drop);
  fab.addEventListener('click', (x) => { if (moved) { x.preventDefault(); moved = false; return; } setChat(!wa.classList.contains('is-open')); });

  const CONSENT = 'site-consent';
  let consent = null;
  try { consent = JSON.parse(localStorage.getItem(CONSENT)); } catch { consent = null; }
  let banner = null;
  const mapBoxes = $$('[data-map-src]');
  const liveMap = (box, focus) => {
    const f = document.createElement('iframe');
    f.title = box.dataset.mapTitle; f.src = box.dataset.mapSrc; f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true;
    box.replaceChildren(f);
    const note = box.parentElement.querySelector('[data-map-note]');
    if (note) {
      note.textContent = 'The live map is on, so some information is shared with Google. ';
      const off = document.createElement('button'); off.type = 'button'; off.textContent = 'Turn it off';
      off.addEventListener('click', () => saveConsent(false));
      note.append(off);
    }
    if (focus) f.focus();
  };
  const closeBanner = () => {
    if (!banner) return;
    const b = banner; banner = null;
    b.classList.remove('is-on');
    root.classList.remove('cookie-ask');
    setTimeout(() => b.remove(), reduced ? 0 : 450);
  };
  function saveConsent(maps, focusBox) {
    const had = consent?.maps;
    consent = { v: 1, at: Date.now(), maps };
    try { localStorage.setItem(CONSENT, JSON.stringify(consent)); } catch { }
    closeBanner();
    if (maps) mapBoxes.forEach((box) => { if (!box.querySelector('iframe')) liveMap(box, box === focusBox); });
    else if (had || mapBoxes.some((box) => box.querySelector('iframe'))) location.reload();
  }
  const openSettings = () => {
    const d = document.createElement('dialog');
    d.className = 'ask cprefs';
    d.setAttribute('aria-labelledby', 'cp-h');
    d.innerHTML = `<h2 id="cp-h">Cookie settings</h2>
      <p>Choose what this site may use. You can change it any time under Cookie settings at the bottom of every page.</p>
      <div class="cprefs__item"><span class="cprefs__txt"><b>Essential</b><span>Remembers this choice, where you put the chat button, and whether you have seen the opening animation. It stays on this device and is never shared.</span></span><span class="cprefs__always">Always on</span></div>
      <label class="cprefs__item"><span class="cprefs__txt"><b>Google Maps</b><span>A live map of our studio. Google receives your IP address and may set its own cookies. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google's privacy policy</a></span></span><input type="checkbox" role="switch" class="cprefs__switch" data-c-maps aria-label="Google Maps"></label>
      <div class="cprefs__row"><button type="button" class="btn btn--soft" data-c-all>Accept all</button><button type="button" class="btn btn--primary" data-c-save>Save choices</button></div>`;
    const sw = $('[data-c-maps]', d);
    sw.checked = !!consent?.maps;
    const shut = () => { if (d.open) d.close(); d.remove(); };
    $('[data-c-save]', d).addEventListener('click', () => { shut(); saveConsent(sw.checked); });
    $('[data-c-all]', d).addEventListener('click', () => { shut(); saveConsent(true); });
    d.addEventListener('click', (x) => { if (x.target === d) shut(); });
    d.addEventListener('close', () => d.remove());
    document.body.append(d); d.showModal();
  };
  const openBanner = () => {
    banner = document.createElement('section');
    banner.className = 'cookies';
    banner.setAttribute('aria-label', 'Cookies');
    banner.innerHTML = `<p><b>Cookies.</b> We only keep what the site needs. Google Maps sets its own, so it stays off until you allow it.</p>
      <div class="cookies__row"><button type="button" class="btn btn--primary" data-c-all>Accept all</button><button type="button" class="btn btn--glass" data-c-none>Essential only</button><button type="button" class="cookies__more" data-cookie-settings>Settings</button></div>`;
    $('[data-c-all]', banner).addEventListener('click', () => saveConsent(true));
    $('[data-c-none]', banner).addEventListener('click', () => saveConsent(false));
    document.body.append(banner);
    root.classList.add('cookie-ask');
    requestAnimationFrame(() => requestAnimationFrame(() => banner?.classList.add('is-on')));
  };
  document.addEventListener('click', (x) => { if (x.target.closest('[data-cookie-settings]')) { x.preventDefault(); openSettings(); } });
  mapBoxes.forEach((box) => {
    if (consent?.maps) { liveMap(box, false); return; }
    $('[data-map-load]', box).addEventListener('click', () => saveConsent(true, box));
  });
  if (!consent) {
    if (!root.classList.contains('is-intro')) setTimeout(openBanner, 600);
    else addEventListener('intro:done', () => setTimeout(openBanner, 900), { once: true });
  }

  if (!reduced) {
    const rv = $$('.section > .wrap > *, .section > .wrap.about > *, .svl__item, .gal__item').filter((el) => !el.closest('.hero'));
    rv.forEach((el) => el.classList.add('rv'));
    root.classList.add('rv-on');
    const io = new IntersectionObserver((es) => es.filter((x) => x.isIntersecting || x.boundingClientRect.top < 0).forEach((x, i) => {
      x.target.style.setProperty('--rv', Math.min(i, 5));
      x.target.classList.add('is-in');
      io.unobserve(x.target);
      setTimeout(() => x.target.classList.remove('rv', 'is-in'), 1400);
    }), { rootMargin: '0px 0px -6% 0px' });
    rv.forEach((el) => io.observe(el));
  }

  const intro = $('.intro');
  const navLogo = $('.nav .logo');
  const introDone = () => { root.classList.remove('is-intro', 'intro-hold'); intro?.remove(); dispatchEvent(new Event('intro:done')); setTimeout(() => dispatchEvent(new Event('resize')), 300); };
  if (intro && root.classList.contains('is-intro')) {
    clearTimeout(window.__introT);
    const bg = $('.intro__bg', intro);
    const clone = navLogo.cloneNode(true);
    const orig = [navLogo, ...navLogo.querySelectorAll('*')];
    const copy = [clone, ...clone.querySelectorAll('*')];
    orig.forEach((el, i) => { if (getComputedStyle(el).display === 'none') copy[i].remove(); });
    clone.removeAttribute('href'); clone.removeAttribute('aria-label'); clone.tabIndex = -1;
    clone.classList.add('intro__logo');
    const rib = (el, d, t) => {
      if (!el) return d;
      const s = document.createElement('i');
      s.className = 'intro__rib'; s.append(...el.childNodes); el.append(s);
      s.style.setProperty('--d', `${d}s`); s.style.setProperty('--t', `${t}s`);
      return d + t;
    };
    const mark = $('.logo__mark', clone);
    rib(mark, 0.85, 0.6);
    mark.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19.5" pathLength="1"/></svg><i class="intro__pen"></i>');
    let end = rib($('.logo__name b', clone), 1.3, 1.1);
    end = rib($('.logo__name small', clone), end - 0.3, 0.7);
    intro.append(clone);
    const timers = [];
    let flying = false, finished = false;
    const finish = () => { if (finished) return; finished = true; introDone(); };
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
    const bar = document.createElement('i'); bar.className = 'intro__load'; intro.append(bar);
    let written = false, loaded = false, count = 0;
    const assets = $$('img:not([loading="lazy"])').filter((im) => im.getAttribute('src'));
    const total = assets.length + 2;
    const check = () => { if (written && loaded) fly(); };
    const tick = () => { count++; bar.style.setProperty('--p', Math.min(1, count / total).toFixed(3)); if (count >= total) { loaded = true; check(); } };
    assets.forEach((im) => {
      if (im.complete) { tick(); return; }
      let once = false; const f = () => { if (!once) { once = true; tick(); } };
      im.addEventListener('load', f); im.addEventListener('error', f);
    });
    document.fonts.ready.then(tick);
    if (document.readyState === 'complete') tick(); else addEventListener('load', tick, { once: true });
    setTimeout(() => { loaded = true; check(); }, 12000);
    const start = () => {
      const r = navLogo.getBoundingClientRect();
      clone.style.left = `${r.left}px`; clone.style.top = `${r.top}px`;
      const w = clone.getBoundingClientRect().width || r.width, h = r.height;
      const k = Math.min(innerWidth < 640 ? 2 : 2.7, (innerWidth * 0.84) / w);
      clone.style.transform = `translate(${(innerWidth - w * k) / 2 - r.left}px, ${(innerHeight - h * k) / 2 - innerHeight * 0.05 - r.top}px) scale(${k})`;
      intro.classList.add('is-drawing');
      timers.push(setTimeout(() => { written = true; check(); }, (end + 0.9) * 1000));
    };
    intro.addEventListener('pointerdown', fly);
    addEventListener('keydown', fly, { once: true });
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(() => requestAnimationFrame(start));
  } else intro?.remove();
})();
