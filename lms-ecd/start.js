const APP=matchMedia('(display-mode:standalone)').matches;
if(APP)navigator.serviceWorker.register('sw.js');
const load=(...l)=>l.forEach(s=>{const e=document.createElement('script');e.src=s+'.js';e.async=false;document.body.append(e)});
const loadSide=s=>{sessionStorage.setItem(BOX+'side',s);if(APP)localStorage.setItem(BOX+'app',s);load(s);if(matchMedia('(hover:hover) and (pointer:fine)').matches)load('vendor/gsap.min','vendor/ScrollToPlugin.min','glide')};
const leaveSide=()=>{localStorage.removeItem(BOX+'app');['side','staff','in'].forEach(k=>sessionStorage.removeItem(BOX+k));history.replaceState(null,'',location.pathname);location.reload()};
const door=()=>{const g=document.createElement('main');g.className='gate';g.innerHTML=`<div class="gbox"><img class="dcrest" src="${crest()}" alt=""><h1>${esc(INFO.full)}</h1><div class="doors"><button data-side="family">${ic('users')}<b>Family</b><small>${ECD?'Parents/guardians':'Parents/guardians and learners'}</small></button><button data-side="staff">${ic('building')}<b>Staff</b><small>Teachers, office and principal</small></button></div></div>`;document.body.append(g);$$('[data-side]',g).forEach(b=>b.onclick=()=>{loadSide(b.dataset.side);$(`script[src="${b.dataset.side}.js"]`).onload=()=>g.remove()})};
const owner=say=>{const g=document.createElement('main');g.className='gate';g.innerHTML=`<div class="gbox"><div class="mark">${ic('logo')}</div><h1>Owner sign-in</h1><button class="btn pri" id="owng" style="margin-top:18px">Continue with Google</button><p role="alert" style="color:var(--red)">${say||''}</p></div>`;document.body.append(g);$('#owng').onclick=()=>Cloud.google()};
const begin=()=>{DB.load();Files.sweep();const side=sessionStorage.getItem(BOX+'side')||(APP&&localStorage.getItem(BOX+'app'));side?loadSide(side):door()};
const code=new URLSearchParams(location.search).get('code');
if(Cloud.key)Cloud.load().then(begin,()=>Cloud.leave());
else if(code&&sessionStorage.getItem('lms.v')){history.replaceState(null,'',location.pathname);Cloud.enter(code).then(()=>{sessionStorage.setItem(BOX+'side','staff');location.reload()},x=>owner(x===403?'This email has no access':'That didn’t work. Try again.'))}
else if(!ECD&&location.hash==='#owner')owner();
else begin();
