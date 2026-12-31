import { NOW, VERSION, SCHOOL, family, esc, facts } from './data.js';

const fam = family(location.hash.slice(1));
const box = t => `<span class="box">${t}</span>`;
const line = t => `<p class="write"><span>${t}</span></p>`;

document.getElementById('main').innerHTML = fam ? `<button type="button" class="btn pri noprint" id="print">Print</button>
<h1>Your child's details and photos</h1>
<p>${SCHOOL}. ${fam.kids.map(k => `${esc(k.name)} ${esc(k.last)}, ${k.grade}`).join('. ')}</p>
<p>${esc(NOW.promise)}</p>
${NOW.asks.map(a => `<section><h2>${esc(a.q)}</h2>${facts(a)}${fam.kids.map(k => `<p class="tickrow"><b>${esc(k.name)}</b>${box('Yes')}${box('No')}</p>`).join('')}</section>`).join('')}
<section class="sign"><p>${esc(NOW.declare)}</p><p>I state that this form was filled in and signed by me.</p><p>${esc(NOW.keepPaper)}</p>${['Name and surname', 'Relationship to the child', 'Signature', 'Date'].map(line).join('')}</section>
<section class="pnotice"><h2>Privacy notice</h2>${NOW.notice.map(([h, t]) => `<h3>${esc(h)}</h3><p>${esc(t)}</p>`).join('')}<p>Wording: ${VERSION}</p></section>` : '<h1>Open this page from the school list</h1>';
document.getElementById('print')?.addEventListener('click', () => print());
