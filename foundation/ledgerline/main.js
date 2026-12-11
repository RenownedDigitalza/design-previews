(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  $$('.btn--glow').forEach((b) => b.insertAdjacentHTML('afterbegin', '<span class="glow-run" aria-hidden="true"></span>'));
  $$('[data-year]').forEach((y) => { y.textContent = new Date().getFullYear(); });
  const galF = $$('[data-gal-f]');
  galF.forEach((b) => b.addEventListener('click', () => {
    galF.forEach((x) => x.setAttribute('aria-pressed', x === b));
    $$('.gal > li').forEach((li) => { li.hidden = !!b.dataset.galF && li.dataset.cat !== b.dataset.galF; });
  }));

  const nav = $('#nav');
  const hero = $('.hero, .sp__hero, .sp__top');
  const dock = $('#dock');
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-solid', y > 40);
    if (dock) dock.classList.toggle('is-on', y > (hero ? hero.offsetHeight * 0.7 : 320));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const show = $('[data-show]');
  if (show && !reduced) {
    const imgs = [...show.children];
    const cap = $('.hero__cap');
    let at = 0;
    const next = () => {
      if (document.hidden) return;
      const n = (at + 1) % imgs.length;
      imgs[n].decode().then(() => {
        imgs[at].classList.remove('is-on'); imgs[n].classList.add('is-on'); at = n;
        if (cap) cap.lastChild.textContent = imgs[n].alt;
      }, () => {});
    };
    const start = () => {
      imgs.forEach((im) => { if (im.dataset.src) { im.srcset = im.dataset.srcset; im.src = im.dataset.src; } });
      setInterval(next, 6000);
    };
    const go = () => { if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true }); };
    if (root.classList.contains('is-intro')) addEventListener('intro:done', go, { once: true }); else go();
  }

  if (!reduced) {
    const rv = $$('.sec > .wrap > *, .svl__item, .gal__item, .pcard, .mnu li');
    rv.forEach((el) => el.classList.add('rv'));
    root.classList.add('rv-on');
    const io = new IntersectionObserver((es) => es.filter((en) => en.isIntersecting || en.boundingClientRect.top < 0).forEach((en, i) => {
      en.target.style.setProperty('--rv', Math.min(i, 5));
      en.target.classList.add('is-in');
      io.unobserve(en.target);
      setTimeout(() => en.target.classList.remove('rv', 'is-in'), 1400);
    }), { rootMargin: '0px 0px -6% 0px' });
    rv.forEach((el) => io.observe(el));
  }

  const menuBtn = $('[data-menu]');
  const menu = $('#menu');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', open);
    menu.hidden = !open;
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => { if (!menu.hidden && !e.target.closest('#menu, [data-menu]')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

  const hours = JSON.parse($('#hours').textContent);
  const pill = $('[data-open-pill]');
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const hhmm = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;
  const sa = new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Johannesburg' }));
  const day = sa.getDay(), now = sa.getHours() + sa.getMinutes() / 60;
  const today = hours[day];
  let text, open = false;
  if (today && now >= today[0] && now < today[1]) { open = true; text = `Open now · closes ${hhmm(today[1])}`; }
  else {
    let d = day, first = true;
    for (let i = 0; i < 8; i++) {
      const h = hours[d];
      if (h && (!first || now < h[0])) { text = `Closed · opens ${i === 0 ? 'today' : i === 1 ? 'tomorrow' : DAYS[d]} ${hhmm(h[0])}`; break; }
      d = (d + 1) % 7; first = false;
    }
  }
  if (pill && text) { pill.hidden = false; pill.classList.toggle('is-open', open); pill.lastElementChild.textContent = text; }

  $$('[data-prev], [data-next]').forEach((b) => b.addEventListener('click', () => {
    const rail = document.getElementById(b.dataset.prev || b.dataset.next);
    const step = rail.firstElementChild.getBoundingClientRect().width + 18;
    rail.scrollBy({ left: b.dataset.prev ? -step : step, behavior: reduced ? 'auto' : 'smooth' });
  }));
  const pagers = $$('.rail-wrap > .pager');
  const fitPagers = () => pagers.forEach((p) => { const rail = p.parentElement.querySelector('.rail'); p.hidden = rail.scrollWidth <= rail.clientWidth + 2; });
  fitPagers();
  addEventListener('resize', fitPagers);
  addEventListener('load', fitPagers);

  $$('[data-count]').forEach((count) => {
    const rail = document.getElementById(count.dataset.count);
    const n = rail.children.length;
    const update = () => {
      const w = rail.firstElementChild.getBoundingClientRect().width + 18;
      count.textContent = `${Math.min(n, Math.round(rail.scrollLeft / w) + 1)} / ${n}`;
    };
    rail.addEventListener('scroll', update, { passive: true });
  });

  const steps = $$('[data-proc]');
  if (steps.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => en.target.classList.toggle('is-on', en.isIntersecting)), { rootMargin: '-35% 0px -35% 0px' });
    steps.forEach((s) => io.observe(s));
  }

  const fmtPhone = (v) => {
    const d = v.replace(/[^\d+]/g, '');
    if (d.startsWith('+27')) { const r = d.slice(3); return `+27 ${r.slice(0, 2)} ${r.slice(2, 5)} ${r.slice(5, 9)}`.trim(); }
    return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 10)}`.trim();
  };
  $$('[data-phone]').forEach((i) => i.addEventListener('input', () => { i.value = fmtPhone(i.value); }));

  $$('[data-request]').forEach((form) => {
    const err = $('[data-rq-err]', form);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = [];
      $$('[required]', form).forEach((f) => {
        const ok = f.dataset.phone !== undefined ? f.value.replace(/\D/g, '').length >= 10 : f.value.trim().length > 1;
        f.setAttribute('aria-invalid', !ok);
        if (!ok) bad.push(f);
      });
      if (bad.length) {
        err.hidden = false;
        err.textContent = bad.length > 1 ? 'Please add your name and a phone number we can call.' : bad[0].dataset.phone !== undefined ? 'Please check the phone number: 10 digits, like 082 555 0142.' : 'Please add your name.';
        bad[0].focus();
        return;
      }
      $('[data-rq-panel]', form).hidden = true;
      const done = $('[data-rq-done]', form);
      done.hidden = false;
      done.focus();
    });
  });

  const book = $('[data-book]');
  if (book) {
    const steps = $$('[data-step]', book), prog = $$('[data-prog]'), err = $('[data-bk-err]');
    const back = $('[data-bk-back]'), label = $('[data-bk-label]'), whenBox = $('#bk-when');
    const sum = (k, v) => { const d = $(`[data-sum="${k}"]`); if (d) d.textContent = v || '—'; };
    const pre = new URLSearchParams(location.search).get('s');
    const preBox = pre && $(`input[name="service"][value="${CSS.escape(pre)}"]`, book);
    if (preBox) preBox.checked = true;
    const optText = () => $$('.bk__opt', book).map((f, i) => {
      const v = $('input:checked', f).value.replace(/\s*\(.*\)/, ''), l = $('legend', f).textContent.toLowerCase();
      return i === 0 || v.toLowerCase().includes(l) ? v : `${v} ${l}`;
    }).join(', ');
    const svcName = () => { const n = $('input[name="service"]:checked', book)?.dataset.name; const o = optText(); return o ? `${n} (${o})` : n; };
    sum('service', svcName());
    book.addEventListener('change', (e) => { if (e.target.name === 'service' || e.target.dataset.opt !== undefined) sum('service', svcName()); });
    const order = book.dataset.kind === 'order';
    const whenText = () => whenBox.value.trim();
    whenBox.addEventListener('input', () => sum('when', whenText() || 'You’ll tell us'));
    let step = 1;
    const show = (n) => {
      step = n;
      steps.forEach((s) => { s.hidden = +s.dataset.step !== n; });
      prog.forEach((p) => { const k = +p.dataset.prog; p.classList.toggle('is-on', k === n); p.classList.toggle('is-done', k < n); });
      back.hidden = n === 1; err.hidden = true;
      label.textContent = n === 2 ? book.dataset.confirm : 'Next';
      requestAnimationFrame(() => { const r = $('.bk__prog').getBoundingClientRect(); if (r.top < 80 || r.bottom > innerHeight * 0.5) $('.bk__main').scrollIntoView({ block: 'start', behavior: 'instant' }); });
    };
    back.addEventListener('click', () => show(step - 1));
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
    book.addEventListener('submit', (e) => {
      e.preventDefault();
      if (step === 1) { show(2); return; }
      const bad = [];
      $$('[required]', book).forEach((f) => {
        const ok = f.dataset.phone !== undefined ? f.value.replace(/\D/g, '').length >= 10 : f.value.trim().length > 1;
        f.setAttribute('aria-invalid', !ok);
        if (!ok) bad.push(f);
      });
      if (bad.length) {
        err.hidden = false;
        err.textContent = bad.length > 1 ? 'Please add your name and a phone number we can call.' : bad[0].dataset.phone !== undefined ? 'Please check the phone number: 10 digits, like 082 555 0142.' : 'Please add your name.';
        bad[0].focus(); return;
      }
      book.hidden = true;
      prog.forEach((p) => { p.classList.remove('is-on'); p.classList.add('is-done'); });
      const done = $('[data-bk-done]');
      $('[data-bk-sum]', done).textContent = whenText() ? `${svcName()}, ${whenText()}.` : `${svcName()}.`;
      const f = new FormData(book), custom = book.dataset.custom === 'true';
      const hasPhoto = !!photo?.files[0];
      $('[data-bk-photo-note]', done).hidden = !hasPhoto;
      const msg = [`Hi ${book.dataset.biz}, I'd like to ${order ? 'order' : 'book'}: ${svcName()}`, `${order ? 'Pickup' : 'Day and time'}: ${whenText() || 'please suggest one'}`, `Name: ${f.get('name').trim()}`, `Phone: ${f.get('phone').trim()}`, f.get('email').trim() && `Email: ${f.get('email').trim()}`, f.get('note').trim() && `${custom ? 'Special request' : 'Note'}: ${f.get('note').trim()}`, hasPhoto && 'I’ll send a photo of what I have in mind in this chat.'].filter(Boolean).join('\n');
      $('[data-bk-wa]', done).href = `https://wa.me/${book.dataset.wa}?text=${encodeURIComponent(msg)}`;
      done.hidden = false; done.focus();
    });
  }

  const fab = $('[data-chat-open]');
  const chat = $('#chat');
  if (fab && chat) {
    const bot = JSON.parse($('#bot').textContent);
    const log = $('[data-chat-log]', chat), chips = $('[data-chat-chips]', chat), form = $('[data-chat-form]', chat), input = $('#chat-in');
    const FAB = 'chat-fab-pos';
    let pos = null;
    const place = () => {
      if (!pos) return;
      const w = fab.offsetWidth, h = fab.offsetHeight;
      const x = Math.max(4, Math.min(innerWidth - w - 4, pos.x * innerWidth));
      const y = Math.max(70, Math.min(innerHeight - h - 4, pos.y * innerHeight));
      fab.style.left = `${x}px`; fab.style.top = `${y}px`; fab.style.right = 'auto'; fab.style.bottom = 'auto';
      const left = x + w / 2 < innerWidth / 2;
      fab.classList.toggle('is-left', left);
      chat.classList.toggle('is-left', left);
    };
    try { pos = JSON.parse(localStorage.getItem(FAB)); } catch { }
    place();
    addEventListener('resize', place);
    let drag = null, moved = false;
    fab.addEventListener('pointerdown', (e) => {
      const r = fab.getBoundingClientRect();
      drag = { x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, h: r.height };
      moved = false;
      fab.setPointerCapture(e.pointerId);
    });
    fab.addEventListener('pointermove', (e) => {
      if (!drag) return;
      if (!moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
      moved = true;
      fab.classList.add('is-dragging');
      fab.style.left = `${Math.max(4, Math.min(innerWidth - drag.w - 4, e.clientX - drag.dx))}px`;
      fab.style.top = `${Math.max(70, Math.min(innerHeight - drag.h - 4, e.clientY - drag.dy))}px`;
      fab.style.right = 'auto'; fab.style.bottom = 'auto';
    });
    const drop = (e) => {
      if (!drag) return;
      if (moved) {
        const r = fab.getBoundingClientRect();
        fab.classList.remove('is-dragging');
        pos = { x: +(r.left / innerWidth).toFixed(4), y: +(r.top / innerHeight).toFixed(4) };
        place();
        try { localStorage.setItem(FAB, JSON.stringify(pos)); } catch { }
      }
      drag = null;
    };
    fab.addEventListener('pointerup', drop);
    fab.addEventListener('pointercancel', drop);

    const scrollLog = () => { log.scrollTop = log.scrollHeight; };
    const say = (text, who = 'bot', links = []) => {
      const m = document.createElement('div');
      m.className = `msg msg--${who}`;
      m.textContent = text;
      if (links.length) {
        const row = document.createElement('div');
        row.className = 'msg__links';
        links.forEach(([label, href, main]) => {
          const a = document.createElement('a');
          a.textContent = label; a.href = href;
          if (main) a.className = 'is-main';
          if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
          row.append(a);
        });
        m.append(row);
      }
      log.append(m); scrollLog();
    };
    const offer = (list) => {
      chips.replaceChildren();
      list.forEach(([label, fn]) => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = label;
        b.addEventListener('click', () => { say(label, 'me'); reply(fn); });
        chips.append(b);
      });
    };
    const reply = (fn) => {
      chips.replaceChildren();
      const t = document.createElement('div');
      t.className = 'msg msg--bot msg--typing'; t.innerHTML = '<i></i><i></i><i></i>';
      log.append(t); scrollLog();
      setTimeout(() => { t.remove(); fn(); }, reduced ? 150 : 650);
    };
    const human = [['Talk to a person', () => {
      say(`The team is happy to help. WhatsApp ${bot.whatsapp} or call ${bot.phone}.`, 'bot', [['WhatsApp us', `https://wa.me/${bot.wa}`, true], ['Call', `tel:${bot.tel}`]]);
      offer(main());
    }]];
    const svcChips = () => bot.services.map((s) => [s.name, () => {
      say(`${s.name}: ${s.line}\n${s.price}.`, 'bot', [[`${bot.book}: ${s.name}`, `book.html?s=${s.slug}`, true], ['More about it', `${s.slug}.html`]]);
      offer(main());
    }]);
    const prices = () => {
      const lines = [...bot.services, ...bot.menu].map((s) => `${s.name}: ${s.price}`);
      say(`Here are our prices:\n${lines.join('\n')}`, 'bot', [[bot.book, 'book.html', true]]);
      offer(main());
    };
    const hours = () => { say(`Our hours:\n${bot.hours.join('\n')}`); offer(main()); };
    const book = () => { say(`Easy. Pick what you need, tell us when suits you, and we’ll confirm on WhatsApp.`, 'bot', bot.services.map((s, i) => [s.name, `book.html?s=${s.slug}`, i === 0])); offer(main()); };
    const soon = () => {
      const b = bot.booking;
      say(`${b.text}${b.custom ? `\nWe take on: ${b.customWork.charAt(0).toLowerCase()}${b.customWork.slice(1)}` : ''}`, 'bot', [[bot.book, 'book.html', true]]);
      offer(main());
    };
    const main = () => [...svcChips(), ['Prices', prices], ['Opening hours', hours], ['How soon?', soon], [bot.book, book], ...human];
    const words = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 3);
    const answer = (text) => {
      const q = text.toLowerCase();
      const svc = bot.services.find((s) => words(s.name).some((w) => q.includes(w)));
      if (/price|cost|how much|fee|charge|rand|\br\d/.test(q)) return prices();
      if (/how (long|soon|fast|quick)|turnaround|ready|earliest|ahead|notice|same.?day|today|tomorrow|custom|special request|personali[sz]/.test(q)) return soon();
      if (/open|hour|close|time|weekend|sunday|saturday/.test(q) && !svc) return hours();
      if (/book|appointment|order|slot|available|come out|visit/.test(q)) {
        if (!svc) return book();
        say(`I can book ${svc.name.toLowerCase()} for you.`, 'bot', [[`${bot.book}: ${svc.name}`, `book.html?s=${svc.slug}`, true]]);
        return offer(main());
      }
      if (/person|human|call|whatsapp|speak|talk/.test(q)) return human[0][1]();
      let best = null, score = 0;
      const qw = new Set(words(q));
      bot.faq.forEach((f) => { const s = words(f.q + ' ' + f.a).filter((w) => qw.has(w)).length; if (s > score) { score = s; best = f; } });
      if (best && score >= 1) { say(best.a); return offer(main()); }
      if (svc) return svcChips().find(([n]) => n === svc.name)[1]();
      say(`I'm not sure about that one, but the team will know. WhatsApp ${bot.whatsapp} or call ${bot.phone}.`, 'bot', [['WhatsApp us', `https://wa.me/${bot.wa}`, true]]);
      offer(main());
    };
    let started = false;
    const open = () => {
      chat.hidden = false; root.classList.add('chat-open');
      if (!started) {
        started = true;
        say(`Hi, I'm the ${bot.name} assistant. I can tell you about prices and times, answer questions, or get you booked in.`);
        offer(main());
      }
      setTimeout(() => input.focus({ preventScroll: true }), 50);
    };
    const close = () => { chat.hidden = true; root.classList.remove('chat-open'); fab.focus({ preventScroll: true }); };
    fab.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; return; } open(); });
    $('[data-chat-close]', chat).addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !chat.hidden) close(); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      say(text, 'me');
      reply(() => answer(text));
    });
  }

  const CONSENT = 'site-consent';
  const readConsent = () => {
    try {
      const c = JSON.parse(localStorage.getItem(CONSENT));
      return c && c.v === 1 && Date.now() - c.at < 365 * 864e5 ? c : null;
    } catch { return null; }
  };
  let consent = readConsent();
  let banner = null;
  const mapBoxes = $$('[data-map-src]');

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
      off.addEventListener('click', () => saveConsent(false));
      note.append(off);
    }
    if (focus) f.focus();
  };
  const showMaps = (focusBox) => mapBoxes.forEach((box) => { if (!box.querySelector('iframe')) liveMap(box, box === focusBox); });

  const closeBanner = () => {
    if (!banner) return;
    const b = banner; banner = null;
    b.classList.remove('is-on');
    document.documentElement.classList.remove('cookie-ask');
    setTimeout(() => b.remove(), reduced ? 0 : 450);
  };
  const saveConsent = (maps, focusBox) => {
    const had = consent?.maps;
    consent = { v: 1, at: Date.now(), maps };
    try { localStorage.setItem(CONSENT, JSON.stringify(consent)); } catch { }
    closeBanner();
    if (maps) showMaps(focusBox);
    else if (had || mapBoxes.some((box) => box.querySelector('iframe'))) location.reload();
  };

  const openSettings = () => {
    const d = document.createElement('dialog');
    d.className = 'ask cprefs';
    d.setAttribute('aria-labelledby', 'cp-h');
    d.innerHTML = `<h2 id="cp-h">Cookie settings</h2>
      <p>Choose what this site may use. You can change it any time under Cookie settings at the bottom of every page.</p>
      <div class="cprefs__item"><span class="cprefs__txt"><b>Essential</b><span>Remembers this choice. It stays on this device and is never shared.</span></span><span class="cprefs__always">Always on</span></div>
      <label class="cprefs__item"><span class="cprefs__txt"><b>Google Maps</b><span>The live map of where to find us. Google receives your IP address and may set its own cookies. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google's privacy policy</a></span></span><input type="checkbox" role="switch" class="cprefs__switch" data-c-maps aria-label="Google Maps"></label>
      <div class="cprefs__row"><button type="button" class="btn btn--soft" data-c-all>Accept all</button><button type="button" class="btn btn--primary" data-c-save>Save choices</button></div>`;
    const sw = d.querySelector('[data-c-maps]');
    sw.checked = !!consent?.maps;
    const done = () => { if (d.open) d.close(); d.remove(); };
    d.querySelector('[data-c-save]').addEventListener('click', () => { done(); saveConsent(sw.checked); });
    d.querySelector('[data-c-all]').addEventListener('click', () => { done(); saveConsent(true); });
    d.addEventListener('click', (e) => { if (e.target === d) done(); });
    d.addEventListener('close', () => d.remove());
    document.body.append(d); d.showModal();
  };

  const openBanner = () => {
    banner = document.createElement('section');
    banner.className = 'cookies';
    banner.setAttribute('aria-label', 'Cookies');
    banner.innerHTML = `<p><b>Cookies.</b> We only keep what the site needs. Google Maps sets its own, so it stays off until you allow it.</p>
      <div class="cookies__row"><button type="button" class="btn btn--primary" data-c-all>Accept all</button><button type="button" class="btn btn--glass" data-c-none>Essential only</button><button type="button" class="cookies__more" data-cookie-settings>Settings</button></div>`;
    banner.querySelector('[data-c-all]').addEventListener('click', () => saveConsent(true));
    banner.querySelector('[data-c-none]').addEventListener('click', () => saveConsent(false));
    document.body.append(banner);
    document.documentElement.classList.add('cookie-ask');
    requestAnimationFrame(() => requestAnimationFrame(() => banner?.classList.add('is-on')));
  };

  document.addEventListener('click', (e) => { if (e.target.closest('[data-cookie-settings]')) { e.preventDefault(); openSettings(); } });
  mapBoxes.forEach((box) => {
    if (consent?.maps) { liveMap(box, false); return; }
    box.querySelector('[data-map-load]')?.addEventListener('click', () => saveConsent(true, box));
  });
  if (!consent) {
    if (root.classList.contains('is-intro')) addEventListener('intro:done', () => setTimeout(openBanner, 900), { once: true });
    else setTimeout(openBanner, 900);
  }

  const intro = $('.intro');
  const navLogo = $('.nav .logo');
  const introDone = () => { root.classList.remove('is-intro', 'intro-hold'); intro?.remove(); dispatchEvent(new Event('intro:done')); setTimeout(() => dispatchEvent(new Event('resize')), 300); };
  if (intro && navLogo && root.classList.contains('is-intro')) {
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
    rib(mark, 0.3, 0.6);
    let end = rib($('.logo__txt b', clone), 0.6, 1.1);
    end = rib($('.logo__txt > span', clone), end - 0.3, 0.7);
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
