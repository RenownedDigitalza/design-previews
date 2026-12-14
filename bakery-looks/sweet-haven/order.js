const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const book = $('[data-book]'), done = $('[data-done]'), stepper = $('[data-stepper]');
const when = $('#f-when'), name = $('#f-name'), phone = $('#f-phone');
const item = () => book.querySelector('input[name="item"]:checked');
const wanted = book.querySelector('input[name="item"][value="' + CSS.escape(new URLSearchParams(location.search).get('item') ?? '') + '"]');
if (wanted) { wanted.checked = true; $('[data-pick]').prepend(wanted.closest('label')); }
const date = (d, style) => d.toLocaleDateString('en-ZA', { weekday: style, day: 'numeric', month: style });
const choose = () => {
  const d = item().dataset, earliest = new Date();
  earliest.setDate(earliest.getDate() + Number(d.days));
  if (earliest.getDay() === 0) earliest.setDate(earliest.getDate() + 1);
  $('[data-sum-img]').src = d.img;
  $('[data-sum-item]').textContent = d.name;
  $('[data-sum-notice]').textContent = d.ahead;
  $('[data-sum-price]').textContent = d.from;
  $('[data-need]').textContent = d.name + ' need at least ' + d.notice + ' notice.';
  $('[data-earliest]').textContent = date(earliest, 'long');
  when.placeholder = 'e.g. ' + date(earliest, 'short') + ', 10am';
};
choose();
book.addEventListener('change', (x) => { if (x.target.name === 'item') choose(); });
when.addEventListener('input', () => { $('[data-sum-when]').textContent = when.value.trim() || 'Add a date'; });
let step = 1;
const show = (n) => {
  step = n;
  $$('[data-step]').forEach((p) => { p.hidden = +p.dataset.step !== n; });
  [...stepper.children].forEach((li, k) => { li.className = k + 1 === n ? 'is-now' : k + 1 < n ? 'is-done' : ''; li.setAttribute('aria-current', k + 1 === n ? 'step' : 'false'); });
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
  if (step === 1) { show(2); return; }
  const wrong = [when, name, phone].filter((f) => !check(f));
  if (wrong.length) { wrong[0].focus(); return; }
  const v = (id) => $(id).value.trim(), note = v('#f-note'), email = v('#f-email'), d = item().dataset;
  const msg = ["Hi Sweet Haven Bakery! I'd like to order " + d.order + '.', '', 'Date needed: ' + v('#f-when'), ...(note ? ['Details: ' + note] : []), '', 'Name: ' + v('#f-name'), 'Phone: ' + v('#f-phone'), ...(email ? ['Email: ' + email] : []), '', 'Please let me know the price and if you can do it. Thanks!'].join('\n');
  $('[data-wa]').href = 'https://wa.me/27754016697?text=' + encodeURIComponent(msg);
  $('[data-list]').replaceChildren(...[['Order', d.name], ['Needed', v('#f-when')], ['Name', v('#f-name')], ['Phone', v('#f-phone')]].map(([k, text]) => {
    const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k; dd.textContent = text; row.append(dt, dd); return row;
  }));
  book.hidden = true;
  [...stepper.children].forEach((li) => { li.className = 'is-done'; li.setAttribute('aria-current', 'false'); });
  done.hidden = false;
  stepper.scrollIntoView({ block: 'start', behavior: 'instant' });
  done.focus({ preventScroll: true });
});
