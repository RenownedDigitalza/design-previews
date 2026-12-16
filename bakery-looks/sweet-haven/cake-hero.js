import { cakeScene, spinner } from './cake-scene.js';

const stage = document.querySelector('[data-stage]'), hero = stage.closest('section'), title = document.getElementById('menu-h');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const drift = !reduce && matchMedia('(min-width: 901px)').matches;
const { renderer, cake, aim, resize, render } = await cakeScene();
const host = drift ? Object.assign(document.createElement('div'), { className: 'float' }) : stage;
if (drift) document.body.append(host);
host.append(renderer.domElement);
cake.rotation.y = 0.6;
const turn = spinner(stage, cake);

const clamp = (v) => Math.min(1, Math.max(0, v)), mix = (a, b, t) => a + (b - a) * t;
const progress = () => {
  const h = hero.getBoundingClientRect();
  const p = clamp(-h.top / (h.height * 0.85));
  return p * p * (3 - 2 * p);
};
const place = (e) => {
  const s = stage.getBoundingClientRect(), t = title.getBoundingClientRect();
  const x = mix(s.left + s.width / 2, t.right - 120, e), y = mix(s.top + s.height / 2, t.top + t.height / 2, e);
  host.style.transform = `translate(${x - s.width / 2}px, ${y - s.height / 2}px) scale(${mix(1, 0.3, e)})`;
  host.style.opacity = clamp((t.top - 170) / 180);
};

let last = 0, lastY = scrollY;
const loop = (now) => {
  const dt = Math.min((now - last) / 1000 || 0, 0.05);
  last = now;
  const e = reduce ? 0 : progress();
  if (!reduce) cake.rotation.y += (scrollY - lastY) * 0.004;
  lastY = scrollY;
  turn(dt, reduce ? 0 : 0.22);
  aim(mix(3.1, 5.4, e), mix(7.6, 6.6, e));
  if (drift) {
    place(e);
    if (host.style.opacity === '0') return;
  }
  render();
  stage.classList.add('is-live');
};

const fit = () => {
  resize(stage.clientWidth, stage.clientHeight);
  if (drift) Object.assign(host.style, { width: `${stage.clientWidth}px`, height: `${stage.clientHeight}px` });
};
new ResizeObserver(fit).observe(stage);
fit();
if (drift) renderer.setAnimationLoop(loop);
else new IntersectionObserver(([x]) => renderer.setAnimationLoop(x.isIntersecting ? loop : null)).observe(stage);
