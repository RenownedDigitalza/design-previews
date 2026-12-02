(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  $$('.btn--glow').forEach((b) => b.insertAdjacentHTML('afterbegin', '<span class="glow-run" aria-hidden="true"></span>'));
  $$('[data-year]').forEach((y) => { y.textContent = new Date().getFullYear(); });

  const nav = $('#nav');
  const hero = $('.hero, .sp__hero, .sp__top');
  const dock = $('#dock');
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-solid', y > 40);
    if (dock && hero) dock.classList.toggle('is-on', y > hero.offsetHeight * 0.7);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = $('[data-menu]');
  const menu = $('#menu');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', open);
    menu.hidden = !open;
    root.classList.toggle('menu-open', open);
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

  $$('[data-cycle]').forEach((box) => {
    const items = $$('.rv__one', box);
    const count = $('.rv__count', box);
    let i = 0;
    const show = (n) => {
      items[i].hidden = true;
      i = (n + items.length) % items.length;
      items[i].hidden = false;
      count.textContent = `${i + 1} / ${items.length}`;
    };
    $('[data-cycle-prev]', box).addEventListener('click', () => show(i - 1));
    $('[data-cycle-next]', box).addEventListener('click', () => show(i + 1));
  });

  $$('[data-viewer]').forEach((box) => {
    const tabs = $$('[role="tab"]', box);
    const panes = $$('[role="tabpanel"]', box);
    const pick = (t) => {
      tabs.forEach((x) => x.setAttribute('aria-selected', x === t));
      panes.forEach((p) => { p.hidden = p.id !== t.getAttribute('aria-controls'); });
    };
    tabs.forEach((t) => t.addEventListener('click', () => pick(t)));
    box.addEventListener('keydown', (e) => {
      const k = tabs.indexOf(document.activeElement);
      if (k < 0 || !['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      e.preventDefault();
      const n = tabs[(k + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      n.focus(); pick(n);
    });
  });

  const steps = $$('[data-step]');
  if (steps.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => en.target.classList.toggle('is-on', en.isIntersecting)), { rootMargin: '-35% 0px -35% 0px' });
    steps.forEach((s) => io.observe(s));
  }

  const fill = $('[data-fill]');
  if (fill && !reduced) {
    const words = $$('span', fill);
    fill.classList.add('is-ready');
    const paint = () => {
      const r = fill.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
      const n = Math.round(p * words.length);
      words.forEach((w, k) => w.classList.toggle('on', k < n));
    };
    addEventListener('scroll', paint, { passive: true });
    paint();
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
  if (!consent) setTimeout(openBanner, 900);
})();
