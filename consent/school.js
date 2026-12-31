import { SCHOOL, NOW, WORDINGS, FAMILIES, history, latest, startOver, esc, when, day, facts, mark, family } from './data.js';

const main = document.getElementById('main');
const kids = FAMILIES.flatMap(f => f.kids.map(k => ({ ...k, code: f.code, parent: f.parent }))).toSorted((a, b) => a.last.localeCompare(b.last) || a.name.localeCompare(b.name));
const GRADES = ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3'];
const view = { show: 'children', tab: 'all', grade: '', answer: '', find: '' };
const link = code => new URL(`index.html#${code}`, location.href).href;

const rows = () => kids.map(k => ({ ...k, answers: latest(k.code)?.answers[k.id] }));
const inTab = { all: () => true, waiting: k => !k.answers, answered: k => k.answers };
const matches = k => {
  const [ask, v] = view.answer.split(':');
  return inTab[view.tab](k) && (!view.grade || k.grade === view.grade) && (!v || (v === 'yes' ? k.answers?.[ask] === 'yes' : k.answers && k.answers[ask] !== 'yes')) && `${k.name} ${k.last} ${k.parent}`.toLowerCase().includes(view.find.trim().toLowerCase());
};

const records = () => FAMILIES.flatMap(f => history(f.code).map(r => ({ ...r, f }))).filter(r => `${r.name} ${r.f.kids.map(k => `${k.name} ${k.last}`).join(' ')}`.toLowerCase().includes(view.find.trim().toLowerCase())).toSorted((a, b) => b.at.localeCompare(a.at));
const recordTable = () => {
  const list = records();
  document.getElementById('list').innerHTML = list.length ? `<table class="recs"><thead><tr><th scope="col">Submitted by</th><th scope="col">Children</th><th scope="col">Date and time</th><th scope="col">IP address</th></tr></thead><tbody>${list.map(r => `<tr><th scope="row"><button type="button" data-open="${r.f.code}">${esc(r.name)}</button></th><td data-label="Children">${r.f.kids.map(k => esc(k.name)).join(', ')}</td><td data-label="Date and time">${when(r.at)}</td><td data-label="IP address">${r.ip}</td></tr>`).join('')}</tbody></table>` : '<p class="empty">No records match this.</p>';
  document.getElementById('count').textContent = `${list.length} ${list.length === 1 ? 'record' : 'records'}`;
};

const table = () => {
  main.dataset.view = view.show;
  document.querySelectorAll('[data-show]').forEach(b => b.setAttribute('aria-pressed', b.dataset.show === view.show));
  if (view.show === 'records') return recordTable();
  const list = rows().filter(matches);
  document.getElementById('list').innerHTML = list.length ? `<table><thead><tr><th scope="col">Child</th><th scope="col">Class</th>${NOW.asks.map(a => `<th scope="col">${a.short}</th>`).join('')}</tr></thead><tbody>${list.map(k => `<tr><th scope="row"><button type="button" data-open="${k.code}">${esc(k.name)} ${esc(k.last)}</button></th><td class="grade">${k.grade}</td>${k.answers ? NOW.asks.map(a => `<td data-label="${a.short}">${mark(k.answers[a.id])}</td>`).join('') : `<td class="wait" colspan="${NOW.asks.length}"><span>Waiting for an answer</span></td>`}</tr>`).join('')}</tbody></table>` : '<p class="empty">No children match this.</p>';
  const all = rows();
  document.querySelectorAll('[data-tab]').forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.tab === view.tab);
    b.querySelector('span').textContent = all.filter(inTab[b.dataset.tab]).length;
  });
  document.getElementById('count').textContent = `${list.length} ${list.length === 1 ? 'child' : 'children'}`;
};

const record = (r, f) => {
  const w = WORDINGS[r.wording];
  return `<section class="record"><h3>${r.paper ? `Paper form, signed ${day(r.paper.signed)}` : when(r.at)}</h3><p class="quiet">${esc(r.name)}, ${esc(r.rel)}${r.paper ? `<br>Added by ${esc(r.paper.by)}, ${when(r.at)}` : ''}<br>IP address ${r.ip}${r.paper ? ' (school office)' : ''}</p><p class="stated">${esc(r.state)}</p><p class="stated">${esc(r.keep)}</p>${f.kids.map(k => `<div class="kidans">${f.kids.length > 1 ? `<h4>${esc(k.name)}</h4>` : ''}${w.asks.map(a => `<p><span>${a.short}</span>${mark(r.answers[k.id][a.id])}</p>`).join('')}</div>`).join('')}<details><summary>Wording they saw (${r.wording})</summary>${w.asks.map(a => `<h4>${esc(a.q)}</h4>${facts(a)}`).join('')}<p>${esc(w.promise)}</p><p>${esc(w.declare)}</p>${w.notice.map(([h, t]) => `<h4>${esc(h)}</h4><p>${esc(t)}</p>`).join('')}</details></section>`;
};

const open = code => {
  const f = family(code);
  const list = history(code).toReversed();
  const message = `Hello, this is ${SCHOOL}. Please choose what we may do with your child's details and photos. This link is only for your family, so please don't share it: ${link(code)}`;
  const box = document.getElementById('family');
  box.innerHTML = `<div class="sheet"><div class="dhead"><h2 id="fam-title">${esc(f.parent)}</h2><form method="dialog"><button class="btn small">Close</button></form></div>
<p class="quiet">${f.kids.map(k => `${esc(k.name)}, ${k.grade}`).join('<br>')}<br>${f.phone}</p>
<div class="tools"><a class="btn ${list.length ? '' : 'pri'}" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(message)}">Send on WhatsApp</a><button type="button" class="btn" data-copy="${code}">Copy link</button><a class="btn" href="index.html#${code}">Open their form</a><a class="btn" href="paper.html#${code}">Print paper form</a><a class="btn" href="index.html#${code}/paper">Add signed paper</a></div>
${list.length ? record(list[0], f) : '<p class="empty">No answer yet.</p>'}${list.length > 1 ? `<h2 class="older">Earlier answers</h2>${list.slice(1).map(r => record(r, f)).join('')}` : ''}</div>`;
  box.showModal();
  box.scrollTop = 0;
};

main.innerHTML = `<div class="shead"><h1>Consent</h1><p id="count" role="status"></p></div>
<div class="tabs views" role="group" aria-label="View"><button type="button" data-show="children">Children</button><button type="button" data-show="records">Records</button></div>
<div class="filters"><div class="tabs" role="group" aria-label="Show">${[['all', 'All'], ['waiting', 'Waiting'], ['answered', 'Answered']].map(([id, t]) => `<button type="button" data-tab="${id}">${t} <span></span></button>`).join('')}</div>
<search><input type="search" id="find" aria-label="Find a child or parent" placeholder="Find a child or parent" autocomplete="off"><select id="grade" aria-label="Class"><option value="">All classes</option>${GRADES.map(g => `<option>${g}</option>`).join('')}</select><select id="answer" aria-label="Answer"><option value="">All answers</option>${NOW.asks.map(a => `<option value="${a.id}:yes">${a.short}: yes</option><option value="${a.id}:no">${a.short}: not allowed</option>`).join('')}</select></search></div>
<div id="list"></div><button type="button" class="link reset" data-reset>Start the demo over</button><dialog id="family" aria-labelledby="fam-title" closedby="any"></dialog>`;

main.addEventListener('input', e => {
  if (e.target.id in view) { view[e.target.id] = e.target.value; table(); }
});
main.addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.tab) { view.tab = d.tab; table(); }
  if (d.show) { view.show = d.show; table(); }
  if (d.open) open(d.open);
  if (d.copy) { await navigator.clipboard.writeText(link(d.copy)); b.textContent = 'Copied'; }
  if ('reset' in d) { startOver(); table(); }
});
addEventListener('storage', table);
addEventListener('pageshow', () => { document.getElementById('family').close(); table(); });
