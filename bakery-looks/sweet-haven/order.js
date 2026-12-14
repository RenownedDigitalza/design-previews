const book = document.querySelector('[data-book]'), done = document.querySelector('[data-done]'), steps = document.querySelectorAll('[data-stepper] li');
const when = book.querySelector('#f-when'), name = book.querySelector('#f-name'), phone = book.querySelector('#f-phone');
const earliest = new Date();
earliest.setDate(earliest.getDate() + Number(book.dataset.days));
if (earliest.getDay() === 0) earliest.setDate(earliest.getDate() + 1);
const earliestText = earliest.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long' });
document.querySelectorAll('[data-earliest]').forEach((el) => { el.textContent = earliestText; });
when.placeholder = 'e.g. ' + earliest.toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short' }) + ', 10am';
let step = 1;
const show = (n) => {
  step = n;
  book.querySelectorAll('[data-step]').forEach((p) => { p.hidden = +p.dataset.step !== n; });
  steps.forEach((li, k) => { li.className = k + 1 === n ? 'is-now' : k + 1 < n ? 'is-done' : ''; li.setAttribute('aria-current', k + 1 === n ? 'step' : 'false'); });
  document.querySelector('.panel').scrollIntoView({ block: 'start', behavior: 'instant' });
  book.querySelector('[data-step="' + n + '"]').focus({ preventScroll: true });
};
const picked = (f) => book.querySelector('input[name="' + f + '"]:checked').value;
const valid = { 'f-when': (v) => v.length > 1, 'f-name': (v) => v.length > 1, 'f-phone': (v) => v.replace(/\D/g, '').length >= 10 };
const check = (f) => {
  const ok = valid[f.id](f.value.trim()), err = document.getElementById(f.id + '-err');
  f.setAttribute('aria-invalid', String(!ok));
  err.hidden = ok;
  f.setAttribute('aria-describedby', [f.dataset.hint, ok ? '' : err.id].filter(Boolean).join(' '));
  return ok;
};
[when, name, phone].forEach((f) => f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); }));
book.querySelector('[data-next]').addEventListener('click', () => show(2));
book.querySelector('[data-back]').addEventListener('click', () => show(1));
book.addEventListener('submit', (x) => {
  x.preventDefault();
  if (step === 1) { show(2); return; }
  const wrong = [when, name, phone].filter((f) => !check(f));
  if (wrong.length) { wrong[0].focus(); return; }
  const f = new FormData(book), note = f.get('note').trim();
  const rows = [['Order', book.dataset.name], ['Size', picked('size')], ['Flavour', picked('flavour')], ['Needed', when.value.trim()], ['Name', name.value.trim()], ['Phone', phone.value.trim()]];
  const msg = ["Hi Sweet Haven Bakery! I'd like to order " + book.dataset.order + '.', '', ...rows.slice(1, 4).map(([k, v]) => k + ': ' + v), ...(note ? ['Details: ' + note] : []), '', ...rows.slice(4).map(([k, v]) => k + ': ' + v), '', 'Please confirm the price and if you can do this date. Thanks!'].join('\n');
  done.querySelector('[data-wa]').href = 'https://wa.me/27754016697?text=' + encodeURIComponent(msg);
  done.querySelector('[data-list]').replaceChildren(...rows.map(([k, v]) => {
    const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k; dd.textContent = v; d.append(dt, dd); return d;
  }));
  document.querySelector('[data-form]').hidden = true;
  done.hidden = false;
  document.querySelector('.panel').scrollIntoView({ block: 'start', behavior: 'instant' });
  done.focus({ preventScroll: true });
});
