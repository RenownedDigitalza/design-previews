const isForm = (url) => new URL(url).pathname.endsWith('/book.html'), here = isForm(location.href);
let pressed;
const shape = () => {
  if (here) return document.querySelector('form');
  const r = pressed?.getBoundingClientRect();
  return r?.height && r.bottom > 0 && r.top < innerHeight ? pressed : document.querySelector('header .btn');
};
const morph = async (e, other) => {
  if (!e.viewTransition) return;
  if (!other || isForm(other) === here) return e.viewTransition.skipTransition();
  const el = shape();
  const root = document.documentElement;
  if (!here) sessionStorage.setItem('tap', getComputedStyle(el).backgroundColor);
  root.style.setProperty('--tap', sessionStorage.getItem('tap'));
  root.classList.toggle('leaving', !here);
  el.style.viewTransitionName = 'visit';
  await e.viewTransition.finished;
  el.style.viewTransitionName = '';
};
addEventListener('click', (e) => { pressed = e.target.closest('a[href="book.html"]') ?? pressed; }, true);
addEventListener('pageswap', (e) => morph(e, e.activation?.entry.url));
addEventListener('pagereveal', (e) => morph(e, window.navigation?.activation?.from?.url));
