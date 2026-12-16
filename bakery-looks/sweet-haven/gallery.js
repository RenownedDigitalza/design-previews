const track = document.querySelector('.track'), thumbs = [...document.querySelectorAll('.thumbs button')];
let wanted = null, frame = 0;
const mark = (n) => thumbs.forEach((b, i) => b.setAttribute('aria-current', String(i === n)));
thumbs.forEach((b, i) => b.addEventListener('click', () => { wanted = i; mark(i); track.scrollTo({ left: i * track.clientWidth }); }));
track.addEventListener('scroll', () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const now = Math.round(track.scrollLeft / track.clientWidth);
    if (wanted !== null && now !== wanted) return;
    wanted = null;
    mark(now);
  });
}, { passive: true });
track.addEventListener('pointerdown', () => { wanted = null; });
const view = document.querySelector('[data-view3d]'), ar = document.querySelector('[data-ar]'), note = document.querySelector('[data-ar-note]');
if (view) new IntersectionObserver(([x], o) => { if (!x.isIntersecting) return; o.disconnect(); import('./cake-view.js'); }, { root: track, threshold: 0.5 }).observe(view);
if (ar) {
  const abs = (p) => new URL(p, location.href).href;
  if (ar.relList.supports('ar')) { ar.rel = 'ar'; ar.href = abs('../media/cake-ar.usdz'); ar.hidden = false; }
  else if (/android/i.test(navigator.userAgent)) {
    const page = location.href.split('#')[0];
    ar.href = 'intent://arvr.google.com/scene-viewer/1.0?file=' + encodeURIComponent(abs('../media/cake-ar.glb')) + '&mode=ar_preferred&resizable=false&title=' + encodeURIComponent('Chocolate ganache drip cake') + '#Intent;scheme=https;package=com.google.ar.core;action=android.intent.action.VIEW;S.browser_fallback_url=' + encodeURIComponent(page + '#no-ar') + ';end;';
    ar.hidden = false;
    if (location.hash === '#no-ar') {
      note.textContent = 'To place the cake on your table, this phone needs Google Play Services for AR. If your phone supports it, it’s a free download from the Play Store.';
      note.hidden = false;
      history.replaceState(null, '', page);
    }
  }
  else note.hidden = false;
}
