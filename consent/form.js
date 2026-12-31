import { WORDING, VERSION } from './wording.js';
import { send } from './send.js';

const main = document.getElementById('main');
const RELS = ['Mother', 'Father', 'Grandparent', 'Legal guardian'];
const GRADES = ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3'];
const PARENT = ['name', 'rel', 'phone'];
const DETAILS = [...PARENT, 'child', 'grade'];
let request, sent;

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const when = iso => new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Johannesburg' }).format(new Date(iso));
const stated = (name, rel) => WORDING.state.replace(/,? ?\{who\}/, () => [name, rel].filter(Boolean).map(t => `, ${t}`).join(''));

const star = '<span class="req" aria-hidden="true"> *</span>';
const problem = (id, text) => `<p class="err" id="${id}-err" hidden>${text}</p>`;
const field = (id, label, value, attrs, err, picks) => `<div class="field"><label for="${id}">${label}${star}</label><input id="${id}" name="${id}" value="${esc(value ?? '')}" required ${attrs}>${picks ? `<div class="chips">${picks.map(p => `<button type="button" data-pick="${id}" aria-pressed="${p === value}">${p}</button>`).join('')}</div>` : ''}${problem(id, err)}</div>`;
const tick = (id, html) => `<div class="field"><label class="tick"><input type="checkbox" id="${id}" name="${id}" required><span>${html}</span></label>${problem(id, 'Please tick this box to send the form.')}</div>`;
const noticeText = `${WORDING.notice.map(([h, t]) => `<h3>${esc(h)}</h3><p>${esc(t)}</p>`).join('')}<p class="quiet">${VERSION}</p>`;
const notice = `<dialog id="notice" aria-labelledby="notice-title" closedby="any"><div class="sheet"><div class="dhead"><h2 id="notice-title">Privacy notice</h2><form method="dialog"><button class="btn small">Close</button></form></div>${noticeText}</div></dialog>`;
const noticeButton = '<button type="button" class="link" data-notice>Privacy notice</button>';

const show = html => {
  main.innerHTML = html;
  scrollTo(0, 0);
};

const form = (v = {}) => {
  request = crypto.randomUUID();
  show(`<form novalidate id="consent">
<h1 tabindex="-1">Consent form</h1>
<p>${esc(WORDING.promise)}</p>
<p class="quiet noprint"><span class="req" aria-hidden="true">*</span> Required</p>
${field('name', 'Your name and surname', v.name, 'maxlength="120" autocomplete="name" autocapitalize="words"', 'Please fill in your name and surname.')}
${field('rel', 'Your relationship to the child', v.rel, 'maxlength="60" autocomplete="off" autocapitalize="sentences"', 'Please tap or type your relationship.', RELS)}
${field('phone', 'Your cell number', v.phone, 'type="tel" maxlength="20" pattern="[+]?[0-9 ]{10,19}" autocomplete="tel"', 'Please fill in your cell number, at least 10 digits.')}
${field('child', "Child's name and surname", v.child, 'maxlength="120" autocomplete="off" autocapitalize="words"', "Please fill in your child's name and surname.")}
${field('grade', "Child's grade", v.grade, 'maxlength="40" autocomplete="off" autocapitalize="sentences"', 'Please tap or type the grade.', GRADES)}
${WORDING.asks.map(a => `<fieldset aria-describedby="${a.id}-facts"><legend>${esc(a.q)}${star}</legend><dl class="facts" id="${a.id}-facts">${a.facts.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl><div class="yn">${[['yes', 'Yes'], ['no', 'No']].map(([x, t]) => `<label class="${x}"><input type="radio" name="${a.id}" value="${x}" required ${v[a.id] === x ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>${problem(a.id, 'Please choose yes or no.')}</fieldset>`).join('')}
<div class="ticks">${tick('sure', `${esc(WORDING.declare)}${star}`)}
${tick('mine', `<span id="stated">${esc(stated(v.name, v.rel))}</span>${star}`)}
${tick('keep', `<span class="noprint">${esc(WORDING.keep)}</span><span class="paper">${esc(WORDING.keepPaper)}</span>${star}`)}</div>
<div class="paper sign"><p>Signature</p><p>Date</p></div>
<div class="actions"><button class="btn pri">Send</button>${noticeButton}</div>${problem('send', '')}
</form>${notice}<section class="paper pnotice"><h2>Privacy notice</h2>${noticeText}</section>`);
};

const done = () => {
  const line = (k, t) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`;
  show(`<div class="done"><h1 tabindex="-1">Thank you</h1>
<p>Sent on ${when(sent.at)}. To change an answer later, fill in this form again.</p>
<dl class="facts">${line('Submitted by', `${sent.name}, ${sent.rel}`)}${line('Cell number', sent.phone)}${line('Child', `${sent.child}, ${sent.grade}`)}${WORDING.asks.map(a => line(a.q, sent[a.id] === 'yes' ? 'Yes' : 'No')).join('')}</dl>
<div class="actions noprint"><button type="button" class="btn pri" data-another>Fill in for another child</button><button type="button" class="btn" data-change>Change my answers</button><button type="button" class="btn" data-print>Print or save a copy</button>${noticeButton}</div></div>${notice}`);
  main.querySelector('h1').focus({ preventScroll: true });
};

const errorOf = input => document.getElementById(`${input.name}-err`);
const flag = (input, bad) => {
  errorOf(input).hidden = !bad;
  document.getElementsByName(input.name).forEach(i => {
    if (bad) {
      i.setAttribute('aria-invalid', 'true');
      i.setAttribute('aria-describedby', `${input.name}-err`);
    } else {
      i.removeAttribute('aria-invalid');
      i.removeAttribute('aria-describedby');
    }
  });
};

main.addEventListener('submit', async e => {
  if (e.target.id !== 'consent') return;
  e.preventDefault();
  const f = e.target;
  DETAILS.forEach(id => { f.elements[id].value = f.elements[id].value.replace(/\s+/g, ' ').trim(); });
  const inputs = [...f.querySelectorAll('input')];
  inputs.forEach(i => flag(i, !i.checkValidity()));
  const bad = inputs.find(i => !i.checkValidity());
  if (bad) return bad.focus();
  const data = Object.fromEntries(new FormData(f));
  const button = f.querySelector('.pri');
  const err = document.getElementById('send-err');
  button.disabled = true;
  button.textContent = 'Sending';
  err.hidden = true;
  try {
    const { at } = await send({ ...data, sure: f.sure.checked, mine: f.mine.checked, keep: f.keep.checked, request, version: VERSION });
    sent = { ...data, at };
    done();
  } catch (x) {
    err.textContent = x.status === 429 ? 'Too many tries. Please wait an hour and try again.' : x.status === 400 ? 'The form has changed. Please refresh the page and fill it in again.' : 'Not sent. Check your internet and try again.';
    err.hidden = false;
    button.disabled = false;
    button.textContent = 'Send';
  }
});

main.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('notice' in d) document.getElementById('notice').showModal();
  if ('print' in d) print();
  if ('another' in d) { form(Object.fromEntries(PARENT.map(k => [k, sent[k]]))); document.getElementById('child').focus(); }
  if ('change' in d) { form(sent); main.querySelector('h1').focus({ preventScroll: true }); }
  if (d.pick) {
    const input = document.getElementById(d.pick);
    input.value = b.textContent;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }
});

main.addEventListener('input', e => {
  const i = e.target;
  main.querySelectorAll(`[data-pick="${i.name}"]`).forEach(b => b.setAttribute('aria-pressed', b.textContent === i.value.trim()));
  if (i.checkValidity()) flag(i, false);
  if (i.name === 'name' || i.name === 'rel') {
    const f = i.form;
    document.getElementById('stated').textContent = stated(f.elements.name.value.trim(), f.elements.rel.value.trim());
    f.mine.checked = false;
  }
});

form();
