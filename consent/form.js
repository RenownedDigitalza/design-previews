import { NOW, VERSION, SCHOOL, family, latest, save, asked, stateFor, sampleIp, esc, when, day, today, facts, mark } from './data.js';

const [code, mode] = location.hash.slice(1).split('/');
const fam = family(code);
const paper = mode === 'paper';
const main = document.getElementById('main');
const RELS = ['Mother', 'Father', 'Grandparent', 'Legal guardian'];
const KEEP = `consent-draft-${code}-${mode}`;
let draft = JSON.parse(sessionStorage.getItem(KEEP));

const kidsFor = ask => fam.kids.filter(k => asked(ask, draft.answers[k.id]));
const steps = () => ['you', ...NOW.asks.filter(a => kidsFor(a).length).map(a => a.id), 'check'];
const ready = id => {
  if (id === 'you') return draft.name && draft.rel && (!paper || (draft.signed && draft.by));
  const ask = NOW.asks.find(a => a.id === id);
  return !ask || kidsFor(ask).every(k => draft.answers[k.id][id]);
};
const names = list => new Intl.ListFormat('en-ZA').format(list.map(k => k.name));

const show = (html, id) => {
  main.innerHTML = html;
  main.dataset.step = id;
  scrollTo(0, 0);
  main.querySelector('h1').focus({ preventScroll: true });
};
const go = (id, back) => {
  sessionStorage.setItem(KEEP, JSON.stringify(draft));
  history.pushState({ id, back }, '');
  render({ id, back });
};
const progress = id => {
  const list = ['you', ...NOW.asks.filter(a => fam.kids.some(k => draft.answers[k.id][a.needs] !== 'no')).map(a => a.id), 'check'];
  const at = list.indexOf(id) + 1;
  return `<div class="progress"><button type="button" class="back" data-back ${at === 1 ? 'hidden' : ''}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>Back</button><span>${at} of ${list.length}</span><i aria-hidden="true"><b style="scale:${at / list.length} 1"></b></i></div>`;
};
const problem = (id, text) => `<p class="err" id="${id}" hidden>${text}</p>`;
const field = (id, label, value, attrs, err) => `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" value="${esc(value ?? '')}" required ${attrs}>${problem(`${id}-err`, err)}</div>`;

const notice = `<dialog id="notice" aria-labelledby="notice-title" closedby="any"><div class="sheet"><div class="dhead"><h2 id="notice-title">Privacy notice</h2><form method="dialog"><button class="btn small">Close</button></form></div>${NOW.notice.map(([h, t]) => `<h3>${esc(h)}</h3><p>${esc(t)}</p>`).join('')}<p class="quiet">${VERSION}</p></div></dialog>`;
const noticeButton = '<button type="button" class="link" data-notice>Privacy notice</button>';

const kidList = `<ul class="kids">${fam?.kids.map(k => `<li><b>${esc(k.name)}</b><span>${k.grade}</span></li>`).join('')}</ul>`;

const you = back => show(`${progress('you')}<form novalidate data-form="you" data-back-to="${back ?? ''}">
<h1 tabindex="-1">Your child's details and photos</h1>
${kidList}
<p class="promise">${NOW.promise}</p>
${field('name', 'Your name and surname', draft.name, 'autocomplete="name" autocapitalize="words" enterkeyhint="next"', 'Please fill in your name and surname.')}
<div class="field"><label for="rel">Your relationship to ${fam.kids.length > 1 ? 'the children' : esc(fam.kids[0].name)}</label><input id="rel" name="rel" value="${esc(draft.rel ?? '')}" required autocapitalize="sentences" autocomplete="off" enterkeyhint="next">
<div class="chips">${RELS.map(r => `<button type="button" data-rel="${r}" aria-pressed="${draft.rel === r}">${r}</button>`).join('')}</div>${problem('rel-err', 'Please tap or type your relationship.')}</div>
${paper ? `<div class="officebox">${field('signed', 'Date signed on the paper', draft.signed, `type="date" max="${today()}"`, 'Please fill in the date on the paper. It cannot be in the future.')}${field('by', 'Added by', draft.by, 'autocomplete="off" autocapitalize="words"', 'Please fill in who is adding this form.')}</div>` : ''}
<div class="actions"><button class="btn pri">${back ? 'Save' : 'Continue'}</button>${noticeButton}</div></form>${notice}`, 'you');

const question = (ask, back) => {
  const kids = kidsFor(ask);
  show(`${progress(ask.id)}<form novalidate data-form="${ask.id}" data-back-to="${back ?? ''}">
<h1 tabindex="-1" id="q">${esc(ask.q)}</h1>
${facts(ask)}
${kids.map(k => `<fieldset aria-describedby="${k.id}-err"><legend>${esc(k.name)}</legend><div class="yn">${['yes', 'no'].map(v => `<label class="${v}"><input type="radio" name="${k.id}" value="${v}" required ${draft.answers[k.id][ask.id] === v ? 'checked' : ''}><span>${v === 'yes' ? 'Yes' : 'No'}</span></label>`).join('')}</div>${problem(`${k.id}-err`, `Please choose yes or no for ${esc(k.name)}.`)}</fieldset>`).join('')}
<div class="actions"><button class="btn pri">${back ? 'Save' : 'Continue'}</button>${noticeButton}</div></form>${notice}`, ask.id);
};

const summary = (answers, asks, change) => asks.filter(a => fam.kids.some(k => answers[k.id]?.[a.id])).map(a => `<section class="line"><div><h2>${esc(a.q)}</h2>${fam.kids.filter(k => answers[k.id]?.[a.id]).map(k => `<p><span>${esc(k.name)}</span>${mark(answers[k.id][a.id])}</p>`).join('')}</div>${change ? `<button type="button" class="link" data-change="${a.id}" aria-label="Change: ${esc(a.short)}">Change</button>` : ''}</section>`).join('');

const stated = () => paper ? `I state that this paper form was added by me, ${draft.by}.` : stateFor(`${draft.name}, ${draft.rel}`);
const check = () => show(`${progress('check')}<form novalidate data-form="check">
<h1 tabindex="-1">Check your answers</h1>
<section class="line"><div><h2>${esc(draft.name)}</h2><p><span>${esc(draft.rel)}${paper ? `, signed ${day(draft.signed)}` : ''}</span></p></div><button type="button" class="link" data-change="you" aria-label="Change your name or relationship">Change</button></section>
${summary(draft.answers, NOW.asks, true)}
<div class="field"><label class="tick"><input type="checkbox" id="sure" name="sure" required><span>${paper ? 'These answers match the signed paper form, and the school has kept the paper.' : NOW.declare}</span></label>${problem('sure-err', 'Please tick this box to send the answers.')}</div>
<div class="field"><label class="tick"><input type="checkbox" id="mine" name="mine" required><span>${esc(stated())}</span></label>${problem('mine-err', 'Please tick this box to send the answers.')}</div>
${paper ? '' : `<div class="field"><label class="tick"><input type="checkbox" id="keep" name="keep" required><span>${esc(NOW.keep)}</span></label>${problem('keep-err', 'Please tick this box to send the answers.')}</div>`}
<div class="actions"><button class="btn pri">${paper ? 'Save the paper form' : 'Send my answers'}</button>${noticeButton}</div></form>${notice}`, 'check');

const done = () => {
  const r = latest(code);
  show(`<div class="done"><h1 tabindex="-1">${paper ? 'Paper form saved' : `Thank you, ${esc(r.name.split(' ')[0])}`}</h1>
<p class="quiet">${r.paper ? `Signed on paper ${day(r.paper.signed)}, added ${when(r.at)}` : `Answered ${when(r.at)}`}<br>${esc(r.name)}, ${esc(r.rel)}</p>
${summary(r.answers, NOW.asks)}
<div class="actions noprint">${paper ? '<a class="btn pri" href="school.html">Back to the list</a>' : '<button type="button" class="btn" data-again>Change my answers</button><button type="button" class="btn" data-print>Print or save a copy</button>'}${noticeButton}</div></div>${notice}`, 'done');
};

const begin = () => {
  const last = paper ? null : latest(code);
  draft = { name: last?.name, rel: last?.rel, signed: '', by: '', answers: Object.fromEntries(fam.kids.map(k => [k.id, { ...last?.answers[k.id] }])) };
};

const render = ({ id, back }) => {
  if (id === 'done') return done();
  if (!draft) begin();
  const list = steps();
  const missing = list.slice(0, Math.max(list.indexOf(id), 0)).find(s => !ready(s));
  const at = missing ?? (list.includes(id) ? id : 'check');
  if (at === 'you') return you(back);
  if (at === 'check') return check();
  question(NOW.asks.find(a => a.id === at), back);
};

const fail = bad => {
  main.querySelectorAll('.err').forEach(e => { e.hidden = true; });
  main.querySelectorAll('[aria-invalid]').forEach(e => { e.removeAttribute('aria-invalid'); e.removeAttribute('aria-describedby'); });
  bad.forEach(input => {
    const id = `${input.type === 'radio' ? input.name : input.id}-err`;
    document.getElementById(id).hidden = false;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', id);
  });
  bad[0]?.focus();
  return bad.length > 0;
};

main.addEventListener('submit', e => {
  const form = e.target.closest('[data-form]');
  if (!form) return;
  e.preventDefault();
  const id = form.dataset.form;
  form.querySelectorAll('input:not([type=radio]):not([type=checkbox])').forEach(i => { i.value = i.value.trim(); });
  if (fail([...form.querySelectorAll('input')].filter(i => !i.checkValidity()))) return;
  const data = Object.fromEntries(new FormData(form));
  if (id === 'check') {
    const { name, rel, signed, by, answers } = draft;
    save(code, { at: new Date().toISOString(), name, rel, wording: VERSION, state: stated(), keep: paper ? NOW.keepPaper : NOW.keep, ip: sampleIp(paper ? 'office' : code), ...(paper && { paper: { signed, by } }), answers });
    draft = null;
    sessionStorage.removeItem(KEEP);
    history.replaceState({ id: 'done' }, '');
    return done();
  }
  if (id === 'you') Object.assign(draft, data);
  else {
    Object.entries(data).forEach(([kid, v]) => { draft.answers[kid][id] = v; });
    fam.kids.forEach(k => NOW.asks.filter(a => !asked(a, draft.answers[k.id])).forEach(a => { delete draft.answers[k.id][a.id]; }));
  }
  const list = steps();
  const back = form.dataset.backTo;
  go(back ? list.find(s => !ready(s)) ?? back : list[list.indexOf(id) + 1], back);
});

main.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('back' in d) history.back();
  if ('notice' in d) document.getElementById('notice').showModal();
  if ('print' in d) print();
  if ('again' in d) { begin(); go('check'); }
  if (d.change) go(d.change, 'check');
  if (d.rel) {
    const input = document.getElementById('rel');
    input.value = d.rel;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }
});

main.addEventListener('input', e => {
  if (e.target.id === 'rel') main.querySelectorAll('[data-rel]').forEach(b => b.setAttribute('aria-pressed', b.dataset.rel === e.target.value.trim()));
  const id = `${e.target.type === 'radio' ? e.target.name : e.target.id}-err`;
  if (e.target.checkValidity()) {
    document.getElementById(id).hidden = true;
    e.target.closest('form').querySelectorAll(`[name="${e.target.name}"]`).forEach(i => { if (i.checkValidity()) i.removeAttribute('aria-invalid'); });
  }
});

if (!fam) show(`<h1 tabindex="-1">Please open the link ${SCHOOL} sent you</h1><p class="quiet">This link is not complete or no longer works. Ask the school office for a new one.</p>`, 'nolink');
else {
  addEventListener('popstate', e => e.state && (draft ? render(e.state) : done()));
  addEventListener('hashchange', () => location.reload());
  const first = history.state ?? { id: !paper && latest(code) ? 'done' : 'you' };
  history.replaceState(first, '');
  render(first);
}
