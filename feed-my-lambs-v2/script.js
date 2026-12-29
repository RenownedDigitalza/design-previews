const NS = 'http://www.w3.org/2000/svg';
const main = document.querySelector('main'), hero = document.querySelector('.hero'), floor = document.querySelector('.walk');
const yarn = document.querySelector('.yarn'), herd = document.querySelector('.herd');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const [ball, ...followers] = herd.children, lambs = followers.map((el) => ({ el, face: 1, tilt: 0 }));
const STEP = 6;
let pieces = [], spots = [], start = 0, at = 0, last = 0, size = 0, wide = 0, tall = 0, moving = false;

const heroLine = (w, y, bottom) => {
  const k = Math.min(1, w / 1100), n = (v) => v * k;
  return `M${-n(40)} ${y - n(330)}C${n(150)} ${y - n(400)} ${n(230)} ${y - n(170)} ${n(110)} ${y - n(140)}S${-n(30)} ${y - n(260)} ${n(70)} ${y - n(270)}S${n(110)} ${y} ${n(270)} ${y}`
    + `L${w - n(300)} ${y}C${w - n(120)} ${y} ${w + n(30)} ${y - n(90)} ${w - n(20)} ${y - n(210)}S${w - n(190)} ${y - n(190)} ${w - n(150)} ${y - n(80)}S${w * 0.93} ${y} ${w * 0.93} ${bottom}`;
};

const build = () => {
  const box = main.getBoundingClientRect(), w = box.width, bottom = hero.offsetHeight + 30;
  const y = floor.getBoundingClientRect().bottom - box.top + 4;
  const stops = [...document.querySelectorAll('[data-way]')].map((el) => {
    const r = el.getBoundingClientRect();
    return [w * (w < 700 && el.matches('.head') ? 96 : el.dataset.way) / 100, r.top - box.top + r.height * (el.dataset.at ?? 50) / 100];
  });
  const curves = [{ d: heroLine(w, y, bottom), top: 0, end: bottom }];
  let [px, py] = [w * 0.93, bottom];
  for (const [x, sy] of stops) {
    const h = (sy - py) * 0.62;
    curves.push({ d: `M${px} ${py}C${px} ${py + h} ${x} ${sy - h} ${x} ${sy}`, top: py, end: sy });
    [px, py] = [x, sy];
  }
  size = ball.offsetWidth;
  wide = followers[0].offsetWidth;
  tall = followers[0].offsetHeight;
  let from = 0;
  spots = [];
  yarn.replaceChildren();
  pieces = curves.map(({ d, top, end }) => {
    const svg = document.createElementNS(NS, 'svg'), el = document.createElementNS(NS, 'path');
    el.setAttribute('d', d);
    svg.setAttribute('viewBox', `0 ${top - 8} ${w} ${end - top + 16}`);
    svg.style.cssText = `top:${top - 8}px;height:${end - top + 16}px`;
    svg.append(el);
    yarn.append(svg);
    const len = el.getTotalLength(), piece = { el, from, len };
    for (let l = (STEP - from % STEP) % STEP; l < len; l += STEP) { const p = el.getPointAtLength(l); spots.push([p.x, p.y]); }
    el.style.strokeDasharray = `${len} ${len + 20}`;
    from += len;
    return piece;
  });
  start = pieces[0].len;
  at = Math.max(at, start);
  draw();
};

const spot = (l) => spots[Math.max(0, Math.min(spots.length - 1, Math.round(l / STEP)))];
const target = () => {
  const y = scrollY + innerHeight * 0.6 - main.offsetTop;
  let lo = Math.ceil(start / STEP), hi = spots.length - 1;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (spots[mid][1] < y) lo = mid + 1; else hi = mid; }
  return lo * STEP;
};

const draw = () => {
  for (const piece of pieces) {
    const { el, from, len } = piece;
    const left = Math.max(0, Math.min(len, calm ? 0 : from + len - at));
    if (left === piece.left) continue;
    piece.left = left;
    el.style.strokeDashoffset = left;
    el.style.visibility = left === len ? 'hidden' : '';
  }
  const [bx, by] = spot(at);
  ball.style.transform = `translate(${bx - size / 2}px, ${by - size / 2}px) rotate(${at * 1.6}deg)`;
  lambs.forEach((lamb, i) => {
    const l = at - wide * (0.75 + i * 1.02), [x, y] = spot(l), [ax, ay] = spot(l + 18), [cx, cy] = spot(l - 18);
    const dx = ax - cx, dy = ay - cy;
    if (Math.abs(dx) > 5) lamb.face += (Math.sign(dx) - lamb.face) * 0.25;
    lamb.tilt += (Math.max(-30, Math.min(30, Math.atan2(dy, Math.abs(dx)) * 57.3)) - lamb.tilt) * 0.25;
    lamb.el.style.transform = `translate(${x - wide / 2}px, ${y - tall + 4}px) scaleX(${lamb.face}) rotate(${lamb.tilt}deg)`;
    lamb.el.style.opacity = l > start - 40 ? '' : 0;
  });
};

const tick = (now) => {
  const ease = 1 - Math.exp(-Math.min(now - last, 100) / 130);
  last = now;
  const gap = target() - at;
  moving = Math.abs(gap) > 2;
  at += gap * ease;
  herd.classList.toggle('go', moving);
  herd.classList.toggle('out', at > start + 20);
  draw();
  if (moving) requestAnimationFrame(tick);
};
const wake = () => { if (!moving && !calm) { moving = true; last = performance.now(); requestAnimationFrame(tick); } };

new ResizeObserver(() => { build(); wake(); }).observe(main);
addEventListener('scroll', wake, { passive: true });

const LOOKS = ['colour', 'line', 'paper'], stars = [...floor.querySelectorAll('.lamb, .kid')];
let turn = 0;
if (!calm) setInterval(() => {
  if (document.hidden) return;
  const star = stars[turn++ % stars.length];
  star.dataset.look = LOOKS[(LOOKS.indexOf(star.dataset.look) + 1) % LOOKS.length];
}, stars.length > 3 ? 420 : 650);

const watch = new IntersectionObserver((list) => list.forEach((x) => x.target.classList.toggle('rest', !x.isIntersecting)));
document.querySelectorAll('.walk svg, .stops .lamb, .tiles .lamb').forEach((el) => watch.observe(el));

document.querySelector('.menu').addEventListener('click', (e) => { if (e.target.closest('a')) e.currentTarget.hidePopover(); });
