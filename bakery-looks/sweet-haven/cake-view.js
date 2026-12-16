import { cakeScene, spinner } from './cake-scene.js';

const box = document.querySelector('[data-view3d]');
const { renderer, cake, look, aim, resize, render } = await cakeScene();
box.append(renderer.domElement);
cake.rotation.y = 0.6;
const turn = spinner(box, cake, (dy) => { tilt = Math.min(6, Math.max(1.6, tilt + dy * 0.02)); });
let tilt = 3.4, zoom = 0, want = 0, last = 0;

const toggle = () => { want = want ? 0 : 1; };
box.addEventListener('dblclick', toggle);
let tap = 0;
box.addEventListener('pointerup', (x) => {
  if (x.pointerType === 'mouse') return;
  if (x.timeStamp - tap < 300) toggle();
  tap = x.timeStamp;
});

const loop = (now) => {
  const dt = Math.min((now - last) / 1000 || 0, 0.05);
  last = now;
  zoom += (want - zoom) * Math.min(1, dt * 8);
  look.y = 1 + zoom * 0.45;
  turn(dt, 0.18);
  aim(tilt + zoom * 0.4, 7.4 - zoom * 3.4);
  render();
  box.classList.add('is-live');
};

new ResizeObserver(() => resize(box.clientWidth, box.clientHeight)).observe(box);
new IntersectionObserver(([x]) => renderer.setAnimationLoop(x.isIntersecting ? loop : null), { threshold: 0.2 }).observe(box);
