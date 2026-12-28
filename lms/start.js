const load=(...l)=>l.forEach(s=>{const e=document.createElement('script');e.src=s+'.js';e.async=false;document.body.append(e)});
const loadSide=s=>{sessionStorage.setItem('lantern.side',s);load(s);if(matchMedia('(hover:hover) and (pointer:fine)').matches)load('vendor/gsap.min','vendor/ScrollToPlugin.min','glide')};
const leaveSide=()=>{['side','staff','in'].forEach(k=>sessionStorage.removeItem('lantern.'+k));history.replaceState(null,'',location.pathname);location.reload()};
const door=()=>{const g=document.createElement('main');g.className='gate';g.innerHTML=`<div class="gbox"><img class="dcrest" src="${crest()}" alt=""><h1>${esc(INFO.full)}</h1><div class="doors"><button data-side="family">${ic('users')}<b>Family</b><small>Parents/guardians and learners</small></button><button data-side="staff">${ic('building')}<b>Staff</b><small>Teachers, office and principal</small></button></div></div>`;document.body.append(g);$$('[data-side]',g).forEach(b=>b.onclick=()=>{loadSide(b.dataset.side);$(`script[src="${b.dataset.side}.js"]`).onload=()=>g.remove()})};
DB.load();
const side=sessionStorage.getItem('lantern.side');
side?loadSide(side):door();
