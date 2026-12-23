const ICONS={
home:"M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
book:"M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5 2.5 2.5 0 0 0 6.5 24M8 7h8M8 11h5",
tasks:"M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
chart:"M4 20V10M10 20V4M16 20v-7M22 20H2",
cal:"M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M8 2v4M16 2v4",
msg:"M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z",
bell:"M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a2 2 0 0 0 3.4 0",
heart:"M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z",
user:"M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
users:"M16 21a5 5 0 0 0-10 0M11 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21a4.5 4.5 0 0 0-4-4.5M16 3.5a4 4 0 0 1 0 7.5",
search:"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
compass:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z",
mega:"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14",
menu:"M4 6h16M4 12h16M4 18h16",
more:"M5 12h.01M12 12h.01M19 12h.01",
x:"M18 6 6 18M6 6l12 12",
right:"m9 18 6-6-6-6",
left:"m15 18-6-6 6-6",
down:"m6 9 6 6 6-6",
up:"m18 15-6-6-6 6",
upload:"M12 15V3M7 8l5-5 5 5M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
download:"M12 3v12M7 10l5 5 5-5M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
clock:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
alert:"M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
check:"M20 6 9 17l-5-5",
file:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5",
play:"M7 4.5v15l13-7.5z",
video:"M15 10l5-3v10l-5-3M3 6h12v12H3z",
quiz:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
spark:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
sliders:"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4",
wifi:"M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.2-2.8M19 13a10 10 0 0 0-2-1.6M2 8.8a15 15 0 0 1 4.2-2.6M22 8.8A15 15 0 0 0 11 5M12 20h.01",
wallet:"M20 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15v12H5a2 2 0 0 1-2-2V6M16 14h.01",
flag:"M4 22V4M4 4h13l-2 4 2 4H4",
zap:"M13 2 3 14h8l-1 8 10-12h-8z",
edit:"M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
grip:"M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01",
plus:"M12 5v14M5 12h14",
minus:"M5 12h14",
headset:"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 11a9 9 0 0 1 18 0M21 11v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zM21 16v2a4 4 0 0 1-4 4h-5",
panel:"M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v18M14 9l3 3-3 3",
eye:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
lock:"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
send:"M22 2 11 13M22 2l-7 20-4-9-9-4z",
shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
layers:"M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
inbox:"M22 12h-6l-2 3h-4l-2-3H2M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z",
trend:"M3 17l6-6 4 4 8-8M14 7h7v7",
building:"M3 21h18M5 21V5l7-3 7 3v16M9 9h1M14 9h1M9 13h1M14 13h1M9 17h1M14 17h1",
mic:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3",
link:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
copy:"M9 9h11v11H9zM5 15H4V4h11v1",
refresh:"M21 12a9 9 0 1 1-2.6-6.4L21 8M21 3v5h-5",
pen:"M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
pin:"M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
gift:"M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z",
award:"M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.9 7 22l5-3 5 3-1.2-8.1",
star:"M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z",
bag:"M5 7h14l-1 14H6zM9 7V6a3 3 0 0 1 6 0v1",
coffee:"M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2v3M12 2v3",
shirt:"M8 3 3 6l2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0",
image:"M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21",
form:"M9 3h6v3H9zM7 4.5H5V21h14V4.5h-2M8 11h8M8 15h5",
bus:"M5 4h14v13H5zM5 11h14M7 20v-3M17 20v-3M8 14.5h.01M16 14.5h.01",
receipt:"M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6",
card:"M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M7 15h4",
mappin:"M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
gear:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
logo:"M12 2.5 4 7v10l8 4.5 8-4.5V7zM12 2.5v19M4 7l8 4.5L20 7"
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]||ICONS.more}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const dt=(y,m,d,h=0,mi=0)=>new Date(y,m-1,d,h,mi);
const fdate=d=>`${d.getDate()} ${MONTHS[d.getMonth()]}`;
const fday=d=>`${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
const ftime=d=>`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
const daysBetween=(a,b)=>Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-new Date(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
const store={get(k,d){try{const v=localStorage.getItem('lantern.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('lantern.'+k,JSON.stringify(v))}catch(e){}}};
const calm=()=>document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion: reduce)').matches;

const App={routes:{},acts:{},after:{},nav:[],tabs:[],cfg:{},state:{},
mount(cfg){
this.cfg=cfg;this.nav=cfg.nav;this.tabs=cfg.tabs;
document.body.innerHTML=`<div class="app"><aside class="side" id="side"></aside><div class="main"><header class="top" id="top"></header><main class="page" id="page" tabindex="-1"></main></div></div><nav class="bottom" id="bottom" aria-label="Main"></nav><div class="toasts" id="toasts" aria-live="polite"></div><div class="sr" id="live" aria-live="assertive"></div>`;
this.chrome();
addEventListener('hashchange',()=>this.render());
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(a&&this.acts[a.dataset.act]){this.acts[a.dataset.act](a,e)}});
document.addEventListener('change',e=>{const a=e.target.closest('[data-chg]');if(a&&this.acts[a.dataset.chg])this.acts[a.dataset.chg](a,e)});
document.addEventListener('input',e=>{const a=e.target.closest('[data-inp]');if(a&&this.acts[a.dataset.inp])this.acts[a.dataset.inp](a,e)});
document.addEventListener('keydown',e=>{
if((e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();Guide.ask()}
if(e.key==='Escape'){if($('.scrim'))closeLayer();else if(Guide.on)Guide.stop()}
if(cfg.keys)cfg.keys(e)});
},
chrome(){
const c=this.cfg,cur=this.cur||'home';
const navHtml=items=>items.map(n=>n.sep?`<div class="navlab">${esc(n.sep)}</div>`:`<a class="nav ${this.isOn(n)?'on':''}" href="#${n.hash}" data-g="nav-${n.id}">${ic(n.icon)}<span>${esc(n.label)}</span>${n.badge?`<span class="pill ${n.badgeCls||''}">${n.badge}</span>`:''}</a>`).join('');
$('#side').innerHTML=`<div class="brand"><div class="mark">${ic('logo')}</div><div><b>${esc(c.brand)}</b><span>${esc(c.sub)}</span></div></div>${navHtml(this.nav)}<div class="foot">${c.foot||''}</div>`;
const un=c.unread&&c.unread();
$('#top').innerHTML=`<button class="ask" data-act="ask" data-g="ask">${ic('compass')}<span class="lbl">${esc(c.askLabel||'Where is…?')}</span><kbd>/</kbd></button><div class="who">${c.topExtra?c.topExtra():''}<button class="iconbtn ${un?'ringing':''}" data-act="notifs" aria-label="${un?'New notifications':'Notifications'}" data-g="bell">${ic('bell')}${un?'<span class="dot"></span>':''}</button><button class="iconbtn" data-act="me" aria-label="Account" data-g="me"><span class="av">${esc(c.initials())}</span></button></div>`;
$('#bottom').innerHTML=this.tabs.map(id=>{const n=this.nav.find(x=>x.id===id),on=this.isOn(n);return `<button class="${on?'on':''} ${id==='home'?'hub':''}" data-act="go" data-h="${n.hash}" data-g="nav-${n.id}" ${on?'aria-current="page"':''}><span class="tico">${ic(n.icon)}</span><span class="tl">${esc(n.short||n.label)}</span>${n.badge&&n.badgeCls==='bad'?'<span class="dot"></span>':''}</button>`}).join('')+(this.nav.every(n=>n.sep||this.tabs.includes(n.id))?'':`<button data-act="more" data-g="tab-more"><span class="tico">${ic('more')}</span><span class="tl">More</span></button>`);
},
isOn(n){if(!n||n.sep)return false;const b=(this.cur||'home');return n.hash===this.curHash||(n.match||[n.hash]).includes(b)},
render(){
const h=decodeURIComponent(location.hash.slice(1))||'home';
const [base,...rest]=h.split('-');const arg=rest.join('-');
const fn=this.routes[base]||this.routes.home;
this.cur=this.routes[base]?base:'home';this.curHash=h;
closeLayer(true);
$('#page').innerHTML=fn(arg);
this.chrome();
document.title=(this.title||this.cfg.brand)+' · '+this.cfg.titleSuffix;
scrollTo({top:0});
const ab=this.routes[base]?base:'home';if(this.after[ab])this.after[ab](arg);
Guide.refresh();
},
go(h){if(location.hash.slice(1)===h)this.render();else location.hash=h}
};
App.acts.go=a=>App.go(a.dataset.h);
App.acts.ask=()=>Guide.ask();
App.acts.close=()=>closeLayer();
App.acts.more=()=>{const items=App.nav.filter(n=>!n.sep&&!App.tabs.includes(n.id));sheet(`<div class="list">${items.map(n=>`<button class="row" data-act="go" data-h="${n.hash}" data-g="nav-${n.id}"><span class="tile">${ic(n.icon)}</span><span class="grow t">${esc(n.label)}</span>${n.badge?`<span class="pill ${n.badgeCls||''}">${n.badge}</span>`:''}${ic('right','sm')}</button>`).join('')}</div>`)};

function toast(m,icn='check'){const t=document.createElement('div');t.className='toast';t.innerHTML=ic(icn,'sm')+`<span>${esc(m)}</span>`;$('#toasts').append(t);setTimeout(()=>t.remove(),3200)}
function announce(m){const l=$('#live');if(l){l.textContent='';setTimeout(()=>l.textContent=m,30)}}
function closeLayer(now){$$('.scrim,.sheet,.drawer').forEach(x=>{if(now||calm()){x.remove();return}x.classList.remove('in');setTimeout(()=>x.remove(),200)});if(App.onClose){const f=App.onClose;App.onClose=null;f()}}
function layer(cls,html,opt={}){
closeLayer(true);
const s=document.createElement('div');s.className='scrim';s.addEventListener('click',e=>{if(e.target===s)closeLayer()});
let el;
if(cls==='dlg'){el=document.createElement('div');el.className='dlg'+(opt.wide?' wide':'')+(opt.cls?' '+opt.cls:'');el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.innerHTML=html;s.append(el);document.body.append(s)}
else{el=document.createElement('div');el.className=cls;el.setAttribute('role','dialog');el.innerHTML=(cls==='sheet'?'<div class="grab"></div>':'')+html;s.style.background='rgba(8,12,10,.3)';document.body.append(s,el)}
requestAnimationFrame(()=>{s.classList.add('in');el.classList.add('in');const f=el.querySelector('[autofocus]')||el.querySelector('input,textarea,button');f&&f.focus({preventScroll:true});Guide.refresh()});
el.addEventListener('click',e=>{if(e.target.closest('[data-act="go"]'))setTimeout(()=>closeLayer(),0)});
return el}
const modal=(h,o)=>layer('dlg',h,o);
const sheet=h=>layer('sheet',h);
const drawer=h=>layer('drawer',h);
const dlgHead=(t,sub)=>`<div class="dh"><div><h2>${esc(t)}</h2>${sub?`<p class="muted small" style="margin-top:4px">${esc(sub)}</p>`:''}</div><button class="iconbtn" data-act="close" aria-label="Close">${ic('x')}</button></div>`;

let AI=null;
if(window.claude&&window.claude.use){window.claude.use('sample').then(s=>{AI=s}).catch(()=>{})}

const STOP=new Set('where can i find my the is a an how do to see what show me get it for of in on at please where\'s whats what\'s does should am we our you your which page tab button go open check look view there are want need'.split(' '));
const norm=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(w=>w&&!STOP.has(w));
const stem=w=>w.replace(/(ings|ing|es|s)$/,'');

document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches('textarea.grow')){e.preventDefault();e.target.form.requestSubmit()}});
const Guide={on:false,dests:[],ctx:[],log:[],
setup(dests,ctx,examples){this.dests=dests;this.ctx=ctx||[];this.examples=examples||[]},
match(q){
const toks=norm(q).map(stem);const tset=new Set(toks);
let ctx=null;for(const c of this.ctx){if(c.names.some(n=>norm(n).map(stem).every(t=>tset.has(t)))){ctx=c.id;break}}
const res=this.dests.map(d=>{let best=0;for(const p of d.phrases){const pt=norm(p).map(stem);if(!pt.length)continue;const hit=pt.filter(t=>tset.has(t)).length;const sc=hit/pt.length+(hit===pt.length?0.25:0)+(hit?hit*0.04:0);if(sc>best)best=sc}return{d,sc:best}}).filter(r=>r.sc>0).sort((a,b)=>b.sc-a.sc);
return{res,ctx}},
ask(prefill){
const ex=this.examples;
const el=modal(`${dlgHead('Where is…?')}<form class="askbox" id="askf">${ic('compass')}<textarea class="grow" rows="1" id="askq" placeholder="e.g. my maths mark" aria-label="What are you looking for?" autofocus enterkeyhint="search">${esc(prefill||'')}</textarea><button class="btn sm gold" type="submit">Ask</button></form><div id="askout"></div><div class="sugg" id="asksugg"><p class="xs faint" style="padding:0 8px 4px">Try asking</p>${ex.map(x=>`<button type="button" data-ex="${esc(x)}">${ic('search','sm')}<span>${esc(x)}</span></button>`).join('')}</div>`);
el.querySelector('#askf').addEventListener('submit',e=>{e.preventDefault();this.answer(el.querySelector('#askq').value)});
el.querySelectorAll('[data-ex]').forEach(b=>b.addEventListener('click',()=>{el.querySelector('#askq').value=b.dataset.ex;this.answer(b.dataset.ex)}));
if(prefill)this.answer(prefill)},
async answer(q){
q=q.trim();if(!q)return;
const out=$('#askout'),sug=$('#asksugg');if(sug)sug.style.display='none';
const{res,ctx}=this.match(q);
this.log.unshift(q);
if(res.length&&res[0].sc>=0.55){this.show(res[0].d,ctx,res.slice(1,3).map(r=>r.d));return}
if(AI){out.innerHTML=`<div class="ans"><p class="muted">${ic('spark','sm')} Reading your question…</p></div>`;
try{const v=await AI.json(`You route questions inside a learning platform. Pick the ONE destination that answers the question, from this list only. Reply as JSON {"id": string|null, "context": string|null}. Use null id if nothing fits. context is one of the course ids if the question names a course, else null.\nDestinations:\n${this.dests.map(d=>`${d.id}: ${d.title}`).join('\n')}\nCourse ids: ${this.ctx.map(c=>c.id+' ('+c.names.join(', ')+')').join('; ')}\nQuestion: ${q}`,{modelTier:'quick'});
const d=v&&this.dests.find(x=>x.id===v.id);if(d){this.show(d,v.context||ctx,[],true);return}}catch(e){}}
out.innerHTML=`<div class="ans"><p><b>No exact match. Closest:</b></p><div class="sugg" style="margin:0">${(res.length?res.slice(0,3).map(r=>r.d):this.dests.slice(0,3)).map(d=>`<button type="button" data-dest="${d.id}">${ic('compass','sm')}<span>${esc(d.title)}</span></button>`).join('')}</div></div>`;
out.querySelectorAll('[data-dest]').forEach(b=>b.addEventListener('click',()=>this.show(this.dests.find(d=>d.id===b.dataset.dest),ctx)))},
show(d,ctx,alts=[],viaAI){
const out=$('#askout');if(!out)return;
const c=d.needs?(ctx||d.defaultCtx&&d.defaultCtx()):null;
const steps=d.steps(c);
out.innerHTML=`<div class="ans"><div><p class="xs faint">${viaAI?ic('spark','sm')+' Matched by AI':'Found it'}</p><h3 style="margin-top:2px">${esc(d.title)}</h3>${d.note?`<p class="muted small" style="margin-top:4px">${esc(d.note(c))}</p>`:''}</div><div class="route">${steps.map((s,i)=>`${i?ic('right','sm'):''}<span>${esc(s.name)}</span>`).join('')}</div>${d.needs?`<div class="chips">${this.ctx.filter(x=>!x.hide).map(x=>`<button type="button" class="chip ${x.id===c?'on':''}" data-c="${x.id}">${esc(x.short)}</button>`).join('')}</div>`:''}<div class="btnrow"><button class="btn gold" type="button" id="gp-show">${ic('compass','sm')} Show me the way</button></div></div>${alts.length?`<p class="xs faint" style="margin-top:12px">Or did you mean</p><div class="sugg" style="margin-top:2px">${alts.map(a=>`<button type="button" data-dest="${a.id}">${ic('compass','sm')}<span>${esc(a.title)}</span></button>`).join('')}</div>`:''}`;
out.querySelector('#gp-show').addEventListener('click',()=>{closeLayer(true);this.run(d,c)});
out.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>this.show(d,b.dataset.c,alts,viaAI)));
out.querySelectorAll('[data-dest]').forEach(b=>b.addEventListener('click',()=>this.show(this.dests.find(x=>x.id===b.dataset.dest),ctx)))},
run(d,c){
App.cfg.onGuide?.();
if(location.hash.slice(1)!==(d.start||'home')&&d.start!==false){App.go(d.start||'home')}
this.steps=d.steps(c);this.i=0;this.on=true;this.dest=d;this.ctxId=c;
if(!this.ring){this.ring=document.createElement('div');this.ring.className='gp-ring';this.tip=document.createElement('div');this.tip.className='gp-tip';this.tip.setAttribute('role','status');document.body.append(this.ring,this.tip);
document.addEventListener('click',e=>this.onClick(e),true)}
this.ring.style.display=this.tip.style.display='';
this.tries=0;setTimeout(()=>this.refresh(),120);this.loop()},
find(g){return $$(`[data-g="${g}"]`).find(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.top<innerHeight+2000&&getComputedStyle(el).visibility!=='hidden'})},
refresh(){
if(!this.on)return;
const s=this.steps[this.i];if(!s){this.stop();return}
let el=this.find(s.g),via=false;
if(!el&&/^nav-/.test(s.g)){el=this.find('tab-more');via=true;if(el&&$('.sheet'))el=null}
if(!el){this.el=null;this.ring.style.display=this.tip.style.display='none';if(this.tries++<25){clearTimeout(this.rt);this.rt=setTimeout(()=>this.refresh(),80)}else{this.stop();toast('Guide stopped. Ask again any time.','compass')}return}
 this.ring.style.display=this.tip.style.display='';
this.tries=0;this.el=el;this.via=via;
const last=this.i===this.steps.length-1;
el.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});
const say=via?'Open More':s.say;
this.tip.innerHTML=`<div><span class="gp-step">${last?'Here it is':`Step ${this.i+1} of ${this.steps.length-1}`}</span>${s.html?s.html:esc(say)}</div><button aria-label="${last?'Done':'Stop guide'}" data-gp="stop">${ic(last?'check':'x','sm')}</button>`;
this.tip.querySelector('[data-gp]').onclick=()=>this.stop();
announce((last?'Here it is. ':`Step ${this.i+1}: `)+say);
this.ring.style.animation='none';void this.ring.offsetWidth;this.ring.style.animation='';
const a=this.ring.cloneNode(false);this.ring.replaceWith(a);this.ring=a;
if(last){el.classList.add('gp-glow');clearTimeout(this.et);this.et=setTimeout(()=>{el.classList.remove('gp-glow');this.stop()},7000)}
else if(!el.matches('input,textarea,select'))el.focus({preventScroll:true})},
onClick(e){
if(!this.on||!this.el)return;
if(e.target.closest('.gp-tip'))return;
if(this.i===this.steps.length-1&&!this.via){this.stop();return}
if(this.el.contains(e.target)){if(!this.via){this.i++;this.el=null}clearTimeout(this.rt);this.rt=setTimeout(()=>this.refresh(),180)}},
loop(){
if(!this.on)return;
const el=this.el;
if(el&&el.isConnected){const r=el.getBoundingClientRect(),p=6;
Object.assign(this.ring.style,{top:r.top-p+'px',left:r.left-p+'px',width:r.width+2*p+'px',height:r.height+2*p+'px'});
const tw=this.tip.offsetWidth,th=this.tip.offsetHeight;let top=r.bottom+14;if(top+th>innerHeight-70)top=r.top-th-14;if(top<8)top=Math.min(innerHeight-th-80,r.bottom+14);
let left=Math.max(12,Math.min(r.left+r.width/2-tw/2,innerWidth-tw-12));
this.tip.style.top=top+'px';this.tip.style.left=left+'px'}
else if(el&&!el.isConnected){this.el=null;if(this.i>=this.steps.length-1)this.stop();else this.refresh()}
requestAnimationFrame(()=>this.loop())},
stop(){this.on=false;this.el=null;clearTimeout(this.et);if(this.ring){this.ring.style.display='none';this.tip.style.display='none'}$$('.gp-glow').forEach(e=>e.classList.remove('gp-glow'))}
};

const art=(shape=0)=>{const pats=['<circle cx="85%" cy="20%" r="70" fill="#fff"/><circle cx="70%" cy="110%" r="50" fill="#fff"/>','<path d="M0 92 L120 20 L240 92Z M180 92 L300 0 L420 92Z" fill="#fff"/>','<rect x="60%" y="-20" width="90" height="90" rx="18" transform="rotate(20)" fill="#fff"/><rect x="80%" y="40" width="60" height="60" rx="14" fill="#fff"/>','<path d="M0 60 Q 80 10 160 60 T 320 60 T 480 60 V100 H0Z" fill="#fff"/>'];return `<svg class="pat" viewBox="0 0 400 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${pats[shape%pats.length]}</svg>`};
const cover=(hue,code,shape=0)=>`<div class="cover" style="background:${hue}">${art(shape)}<b>${esc(code)}</b></div>`;
const ring=(p,label,cls='',c)=>`<div class="ring ${cls}" style="--p:${Math.max(0,Math.min(100,p))}${c?`;--c:${c}`:''}" role="img" aria-label="${esc(label||p+'%')}"><b>${esc(label??Math.round(p)+'%')}</b></div>`;
const bar=(p,c)=>`<div class="bar" role="img" aria-label="${Math.round(p)}%"><i style="width:${Math.max(0,Math.min(100,p))}%${c?`;background:${c}`:''}"></i></div>`;
