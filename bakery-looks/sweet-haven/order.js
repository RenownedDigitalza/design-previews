const menu = {"birthday-cakes":{"name":"Birthday cakes","days":4,"notice":"4 days’","ahead":"Order 4 days ahead","thumb":"https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=680&h=425&q=70&auto=format&fit=crop","price":590},"themed-cakes":{"name":"Themed cakes","days":7,"notice":"1 week’s","ahead":"Order 1 week ahead","thumb":"https://images.unsplash.com/photo-1741969494234-7d4bcd1002ab?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1741969494234-7d4bcd1002ab?w=680&h=425&q=70&auto=format&fit=crop","price":980},"heart-cakes":{"name":"Heart cakes","days":4,"notice":"4 days’","ahead":"Order 4 days ahead","thumb":"https://images.unsplash.com/photo-1664589076780-295c86106e93?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1664589076780-295c86106e93?w=680&h=425&q=70&auto=format&fit=crop","price":690},"cupcakes":{"name":"Cupcakes","days":3,"notice":"3 days’","ahead":"Order 3 days ahead","thumb":"https://images.unsplash.com/photo-1778904912387-f9d856a8526a?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1778904912387-f9d856a8526a?w=680&h=425&q=70&auto=format&fit=crop","price":260},"bento-cakes":{"name":"Bento cakes","days":3,"notice":"3 days’","ahead":"Order 3 days ahead","thumb":"https://images.unsplash.com/photo-1659679120544-1a968f3003f6?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1659679120544-1a968f3003f6?w=680&h=425&q=70&auto=format&fit=crop","price":320},"baby-shower-cakes":{"name":"Baby shower cakes","days":7,"notice":"1 week’s","ahead":"Order 1 week ahead","thumb":"https://images.unsplash.com/photo-1594300907312-c6603f83b2c6?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1594300907312-c6603f83b2c6?w=680&h=425&q=70&auto=format&fit=crop","price":1150},"tiered-cakes":{"name":"Tiered cakes","days":14,"notice":"2 weeks’","ahead":"Order 2 weeks ahead","thumb":"https://images.unsplash.com/photo-1604702433171-33756f3f3825?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1604702433171-33756f3f3825?w=680&h=425&q=70&auto=format&fit=crop","price":1650},"dessert-cups":{"name":"Dessert cups","days":2,"notice":"2 days’","ahead":"Order 2 days ahead","thumb":"https://images.unsplash.com/photo-1622814651041-b9a3c54d60ab?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1622814651041-b9a3c54d60ab?w=680&h=425&q=70&auto=format&fit=crop","price":270},"milestone-cakes":{"name":"Milestone cakes","days":5,"notice":"5 days’","ahead":"Order 5 days ahead","thumb":"https://images.unsplash.com/photo-1487022171932-100463e54b29?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1487022171932-100463e54b29?w=680&h=425&q=70&auto=format&fit=crop","price":720},"cupcake-bouquets":{"name":"Cupcake bouquets","days":4,"notice":"4 days’","ahead":"Order 4 days ahead","thumb":"https://images.unsplash.com/photo-1596737025163-f1f8d103850c?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1596737025163-f1f8d103850c?w=680&h=425&q=70&auto=format&fit=crop","price":390},"scones":{"name":"Scones","days":2,"notice":"2 days’","ahead":"Order 2 days ahead","thumb":"https://images.unsplash.com/photo-1589114471223-dec0d8d572c6?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1589114471223-dec0d8d572c6?w=680&h=425&q=70&auto=format&fit=crop","price":180},"cookies":{"name":"Cookies","days":2,"notice":"2 days’","ahead":"Order 2 days ahead","thumb":"https://images.unsplash.com/photo-1557310717-d6bea9f36682?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1557310717-d6bea9f36682?w=680&h=425&q=70&auto=format&fit=crop","price":95},"drip-cakes":{"name":"Drip cakes","days":4,"notice":"4 days’","ahead":"Order 4 days ahead","thumb":"https://images.unsplash.com/photo-1554163328-61681c4f303f?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1554163328-61681c4f303f?w=680&h=425&q=70&auto=format&fit=crop","price":640},"cinnamon-rolls":{"name":"Cinnamon rolls","days":2,"notice":"2 days’","ahead":"Order 2 days ahead","thumb":"https://images.unsplash.com/photo-1585190775852-3e6bb2b80184?w=160&h=160&q=70&auto=format&fit=crop","img":"https://images.unsplash.com/photo-1585190775852-3e6bb2b80184?w=680&h=425&q=70&auto=format&fit=crop","price":190}};
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const book = $('[data-book]'), done = $('[data-done]'), stepper = $('[data-stepper]');
const when = $('#f-when'), name = $('#f-name'), phone = $('#f-phone');
const picker = $('[data-picker]'), choices = $('[data-choices]');
const chosen = new Map();
let step = 1;
const mark = () => { const n = step === 2 ? 3 : choices.hidden ? 1 : 2; [...stepper.children].forEach((li, k) => { li.className = k + 1 === n ? 'is-now' : k + 1 < n ? 'is-done' : ''; li.setAttribute('aria-current', k + 1 === n ? 'step' : 'false'); }); };
const described = (slug) => chosen.get(slug).querySelector('textarea').value.trim();
const rand = (n) => 'R' + String(n).replace(/\B(?=(\d{3})+$)/g, ',');
const price = () => 'From ' + rand([...chosen.keys()].reduce((n, s) => n + menu[s].price, 0));
const date = (d, style) => d.toLocaleDateString('en-ZA', { weekday: style, day: 'numeric', month: style });
const el = (tag, text = '', cls = '') => { const n = document.createElement(tag); n.textContent = text; n.className = cls; return n; };
const row = (k, text) => { const div = el('div'); div.append(el('dt', k), el('dd', text)); return div; };
const itemCard = (slug) => {
  const d = menu[slug], card = el('section', '', 'item'), head = el('div', '', 'chosen'), img = el('img'), words = el('span'), remove = el('button', 'Remove'), field = el('div', '', 'field'), label = el('label', 'Description '), text = el('textarea');
  card.setAttribute('aria-label', d.name);
  img.src = d.thumb; img.alt = '';
  words.append(el('b', d.name), el('small', d.ahead));
  remove.type = 'button';
  remove.setAttribute('aria-label', 'Remove ' + d.name);
  remove.addEventListener('click', () => { toggle(slug); if (chosen.size) $('#choice-h').focus({ preventScroll: true }); else openPicker(); });
  head.append(img, words, remove);
  text.id = 'about-' + slug;
  text.rows = 3;
  text.placeholder = 'Size, flavour, colours or a message on top.';
  text.addEventListener('input', () => { if (!text.value) text.style.height = ''; });
  label.htmlFor = text.id;
  label.append(el('small', '(optional)'));
  field.append(label, text);
  card.append(head, field);
  return card;
};
const summarise = () => {
  const all = [...chosen.keys()];
  $('.summary').hidden = !all.length;
  if (!all.length) return;
  const slowest = all.reduce((a, b) => (menu[b].days > menu[a].days ? b : a)), d = menu[slowest], earliest = new Date();
  earliest.setDate(earliest.getDate() + d.days);
  if (earliest.getDay() === 0) earliest.setDate(earliest.getDate() + 1);
  if ($('[data-sum-img]').getAttribute('src') !== menu[all[0]].img) $('[data-sum-img]').src = menu[all[0]].img;
  $('[data-sum-items]').replaceChildren(...all.map((s) => {
    const li = el('li');
    li.append(el('b', menu[s].name), el('span', described(s)));
    return li;
  }));
  $('[data-sum-notice]').textContent = d.ahead.replace('Order ', '');
  $('[data-sum-price]').textContent = price();
  $('[data-need]').textContent = d.name + ' need at least ' + d.notice + ' notice.';
  $('[data-earliest]').textContent = date(earliest, 'long');
  when.placeholder = 'e.g. ' + date(earliest, 'short') + ', 10am';
};
const toggle = (slug) => {
  if (chosen.has(slug)) { chosen.get(slug).remove(); chosen.delete(slug); }
  else { const card = itemCard(slug); chosen.set(slug, card); $('[data-items]').append(card); }
  $('[data-item="' + slug + '"]').setAttribute('aria-pressed', String(chosen.has(slug)));
  $('#pick-err').hidden = true;
  summarise();
};
const goTo = (heading) => { stepper.scrollIntoView({ block: 'start', behavior: 'instant' }); heading.focus({ preventScroll: true }); };
const openPicker = () => { picker.hidden = false; choices.hidden = true; mark(); goTo($('#pick-h')); };
const openChoices = () => { picker.hidden = true; choices.hidden = false; mark(); };
const toChoices = () => {
  $('#pick-err').hidden = chosen.size > 0;
  if (!chosen.size) { $('#pick-err').scrollIntoView({ block: 'center' }); return; }
  openChoices();
  goTo($('#choice-h'));
};
$$('[data-item]').forEach((b) => b.addEventListener('click', () => toggle(b.dataset.item)));
$('[data-picked]').addEventListener('click', toChoices);
$('[data-add]').addEventListener('click', openPicker);
const linked = new URLSearchParams(location.search).get('item');
if (Object.hasOwn(menu, linked)) { toggle(linked); openChoices(); }
$('[data-items]').addEventListener('input', summarise);
when.addEventListener('input', () => { $('[data-sum-when]').textContent = when.value.trim() || 'Add a date'; });
const show = (n) => {
  step = n;
  $$('[data-step]').forEach((p) => { p.hidden = +p.dataset.step !== n; });
  mark();
  stepper.scrollIntoView({ block: 'start', behavior: 'instant' });
  $('[data-step="' + n + '"] h2').focus({ preventScroll: true });
};
const valid = { 'f-when': (v) => v.length > 1, 'f-name': (v) => v.length > 1, 'f-phone': (v) => v.replace(/\D/g, '').length >= 10 };
const check = (f) => {
  const ok = valid[f.id](f.value.trim()), err = $('#' + f.id + '-err');
  f.setAttribute('aria-invalid', String(!ok));
  err.hidden = ok;
  f.setAttribute('aria-describedby', [f.dataset.hint, ok ? '' : err.id].filter(Boolean).join(' '));
  return ok;
};
[when, name, phone].forEach((f) => f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); }));
$('[data-next]').addEventListener('click', () => show(2));
$('[data-back]').addEventListener('click', () => show(1));
book.addEventListener('submit', (x) => {
  x.preventDefault();
  if (step === 1) { if (choices.hidden) toChoices(); else show(2); return; }
  const wrong = [when, name, phone].filter((f) => !check(f));
  if (wrong.length) { wrong[0].focus(); return; }
  const v = (id) => $(id).value.trim(), email = v('#f-email');
  const lines = [...chosen.keys()].map((s) => [menu[s].name, described(s)]);
  const msg = ["Hi Sweet Haven Bakery! I'd like to order:", '', ...lines.map(([item, detail]) => '• ' + item + (detail ? ': ' + detail : '')), '', 'Price: ' + price(), 'Date needed: ' + v('#f-when'), '', 'Name: ' + v('#f-name'), 'Phone: ' + v('#f-phone'), ...(email ? ['Email: ' + email] : []), '', 'Please confirm if you can do it and the final price. Thanks!'].join('\n');
  $('[data-wa]').href = 'https://wa.me/27754016697?text=' + encodeURIComponent(msg);
  $('[data-list]').replaceChildren(...[...lines, ['Price', price()], ['Needed', v('#f-when')], ['Name', v('#f-name')], ['Phone', v('#f-phone')]].map(([k, text]) => row(k, text)));
  book.hidden = true;
  [...stepper.children].forEach((li) => { li.className = 'is-done'; li.setAttribute('aria-current', 'false'); });
  done.hidden = false;
  stepper.scrollIntoView({ block: 'start', behavior: 'instant' });
  done.focus({ preventScroll: true });
});
