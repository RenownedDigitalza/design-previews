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
const view = document.querySelector('[data-view3d]');
if (view) new IntersectionObserver(([x], o) => { if (!x.isIntersecting) return; o.disconnect(); import('./cake-view.js'); }, { root: track, threshold: 0.5 }).observe(view);
