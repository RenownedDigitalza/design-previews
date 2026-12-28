{
const el=document.documentElement,max=()=>el.scrollHeight-innerHeight;
let tw=null,to=0;
const stop=()=>{tw?.kill();tw=null};
const inner=t=>{for(let e=t;e&&e!==document.body&&e!==el;e=e.parentElement)if(e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e};
const glide=(d,duration)=>{to=Math.max(0,Math.min(max(),(tw?to:scrollY)+d));tw?.kill();tw=gsap.to(window,{scrollTo:{y:to,autoKill:false},duration:calm()?0:duration,ease:'power3.out',onComplete:()=>{tw=null}})};
gsap.registerPlugin(ScrollToPlugin);
gsap.ticker.lagSmoothing(0);
addEventListener('wheel',e=>{
if(calm()||e.defaultPrevented||e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target.closest('select')||$('.scrim,#gate')||inner(e.target))return;
e.preventDefault();
const d=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1);
glide(d,Math.abs(d)<50?.3:.7)},{passive:false});
addEventListener('keydown',e=>{
const t=e.target,page=innerHeight*.85,step=e.repeat?50:90,d={ArrowDown:step,ArrowUp:-step,PageDown:page,PageUp:-page,Home:-el.scrollHeight,End:el.scrollHeight,' ':e.shiftKey?-page:page}[e.key],box=inner(t);
if(!d||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||$('.scrim,#gate')||t.matches('input:not([type=checkbox]),textarea,select,video,[contenteditable]')||e.key===' '&&t.matches('button,input,summary')||box&&box.id!=='side'){stop();return}
e.preventDefault();
glide(d,e.repeat?.25:.4)});
['pointerdown','hashchange'].forEach(n=>addEventListener(n,stop,true));
}
