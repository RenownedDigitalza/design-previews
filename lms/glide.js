{
const el=document.documentElement,max=()=>el.scrollHeight-innerHeight;
let tw=null,to=0;
const stop=()=>{tw?.kill();tw=null};
const inner=t=>{for(let e=t;e&&e!==document.body&&e!==el;e=e.parentElement)if(e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY))return true};
gsap.registerPlugin(ScrollToPlugin);
gsap.ticker.lagSmoothing(0);
gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
const wheel=e=>{
if(e.defaultPrevented||e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target.closest('select')||$('.scrim,#gate')||inner(e.target))return;
e.preventDefault();
const d=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1),fine=Math.abs(d)<50;
to=Math.max(0,Math.min(max(),(tw?to:scrollY)+d));
stop();
tw=gsap.to(window,{scrollTo:{y:to,autoKill:false},duration:fine?.3:.7,ease:'power3.out',onComplete:()=>{tw=null}})};
addEventListener('wheel',wheel,{passive:false});
['pointerdown','keydown','hashchange'].forEach(n=>addEventListener(n,stop,true));
return()=>{stop();removeEventListener('wheel',wheel)}})}
