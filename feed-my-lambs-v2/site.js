import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { matte, small, blob, limb, rope, node, join, wave, makeLamb, makeKid, makePaws, torus } from './models.js';

const { sin, cos, abs, max, min, PI, sqrt, atan2, hypot, round, floor } = Math;
const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const main = document.querySelector('main'), hero = document.querySelector('.hero');
const HALF = Math.tan(THREE.MathUtils.degToRad(11));

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.shadowMap.enabled = true;
renderer.localClippingEnabled = true;
renderer.setScissorTest(true);
const gl = renderer.domElement;

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.5;
scene.add(new THREE.HemisphereLight(0xffffff, 0xfff0cf, 1.15));
const sun = new THREE.DirectionalLight(0xfffaf0, 2.2);
sun.position.set(-5, 9, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 5, bottom: -4, near: 1, far: 26 });
sun.shadow.radius = 5;
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.03;
const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 40).rotateX(-PI / 2), new THREE.ShadowMaterial({ color: 0x9a5d00, opacity: 0.3 }));
ground.receiveShadow = true;
scene.add(sun, ground);

const cast = {
  bottle: { ...makeKid('bottle'), x: -2.75, z: -0.7, beat: 1 },
  puffs: { ...makeKid('puffs'), x: -0.95, z: -0.9, beat: 1.04 },
  pack: { ...makeKid('pack'), x: 0.85, z: -0.8, beat: 0.97 },
  pony: { ...makeKid('pony'), x: 2.5, z: -0.7, beat: 1.02 },
  yellow: { ...makeLamb(0xf6ec8c, 0xf2789f), x: -1.95, z: 1.15, beat: 1.3 },
  pink: { ...makeLamb(0xf8c8d4, 0x1f9d99), x: -0.1, z: 1.35, beat: 1.36 },
  blue: { ...makeLamb(0xc5e2ee, 0xf2789f), x: 1.75, z: 1.15, beat: 1.27 },
};
const everyone = Object.values(cast);
everyone.forEach((c, i) => {
  Object.assign(c, { phase: i * 1.7, order: i, hop: -9, holder: join(new THREE.Group(), c.root) });
  c.holder.rotation.order = 'ZYX';
  scene.add(c.holder);
});
const paws = makePaws();
paws.scale.setScalar(0.56);

const WAVE = 3.2, LAP = 20;
const cut = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), thread = matte.clone();
thread.clippingPlanes = [cut];
const strand = node([rope(0xf2789f, Array.from({ length: 81 }, (_, i) => [-16 + i * 0.4, 0.05, sin((i * 0.4 / WAVE) * PI * 2) * 0.16]), 0.05)], 0, 0, 1.95, thread);
const yarn = node([blob(0xf2789f, 0, 0, 0, 0.36), ...[[0, 0], [0.5, 0.3], [1.1, 0.9], [1.6, 0.2], [2.2, 1.3], [2.7, 0.6]].flatMap(([a, b]) => [-0.1, 0, 0.1].map((o) => torus(0xe65f8b, sqrt(0.1369 - o * o), 0.03, sin(a) * cos(b) * o, sin(b) * o, cos(a) * cos(b) * o, 1, 1, 1, -b, a, 0)))]);
const daisies = Array.from({ length: 11 }, (_, i) => {
  const petals = Array.from({ length: 6 }, (_, j) => small(i % 2 ? 0xf9a9c0 : 0xffffff, cos(j * PI / 3) * 0.12, 0.34 + sin(j * PI / 3) * 0.12, 0, 0.075, 0.075, 0.03));
  const d = node([...petals, small(i % 2 ? 0xffffff : 0xf2789f, 0, 0.34, 0.03, 0.06, 0.06, 0.035), limb(0x4f9d55, 0.022, 0.28, 0, 0.3, -0.03), small(0x4f9d55, 0.07, 0.1, 0, 0.08, 0.03, 0.04, 0, 0, 0.5)], 0, 0, [-2.6, -3.6, -2.1, -3][i % 4]);
  d.home = i * LAP / 11;
  return d;
});
const meadow = join(new THREE.Group(), strand, ...daisies);
scene.add(meadow, yarn, paws);

const jump = (u) => {
  if (u <= 0 || u >= 1) return [0, 0];
  if (u < 0.2) return [0, -0.2 * sin((u / 0.2) * PI / 2)];
  if (u < 0.62) { const a = (u - 0.2) / 0.42; return [sin(a * PI), 0.16 * cos(a * PI * 0.9) * (1 - a * 0.4)]; }
  const b = (u - 0.62) / 0.38;
  return [0, -0.2 * cos(b * PI * 2.5) * (1 - b) ** 2];
};
const look = { x: 0, y: 0 };
let time = 0, walk = 0;

const clear = () => {
  for (const c of everyone) c.holder.visible = false;
  meadow.visible = yarn.visible = paws.visible = ground.visible = false;
};
const act = (c, { x = 0, y = 0, z = 0, yaw = 0, roll = 0, turn = 0, p = 0, k = 0, asleep = false, grounded = false, spring = 1 }) => {
  const [lift, press] = grounded ? [0, 0] : jump((time - c.hop) / 0.95);
  c.pose(p, time, k);
  c.holder.visible = true;
  c.holder.position.set(x, y + lift * spring * 0.85 * (c.tall < 1 ? 1.15 : 0.75), z);
  c.holder.scale.set(1 - press * 0.55, 1 + press, 1 - press * 0.55);
  c.holder.rotation.set(0, yaw, roll);
  c.head.rotation.y = turn + look.x * 0.18 + sin(time * 0.6 + c.order) * 0.08;
  const wink = (time + c.order * 0.83) % 3.9, lid = asleep ? 0 : wink < 0.16 ? abs(wink - 0.08) / 0.08 : 1;
  for (const { eye, pupil } of c.eyes) {
    eye.scale.y = 0.1 + lid * 0.9;
    pupil.position.set(-0.012 + look.x * 0.02, look.y * -0.02, 0);
  }
};

const herd = [cast.pink, cast.yellow, cast.blue].map((c) => ({ c, yaw: 0, dist: 0 }));
const ball = { heading: 0, spin: new THREE.Quaternion() };
let pace = 0;

const acts = {
  hero: { up: 0.13, y: 2.08, x: 0.12, half: 2.68, wide: 3.75, who: Object.keys(cast), frame(v) {
    const spread = clamp(v.cam.aspect / 1.7, 1, 1.5), run = walk * 0.24;
    ground.visible = meadow.visible = yarn.visible = true;
    everyone.forEach((c, i) => {
      const arrive = calm ? 0 : (1 - clamp((time - 0.15 * (6 - i)) / 1.7, 0, 1)) ** 3 * -11;
      act(c, { x: c.x * spread + arrive, z: c.z, yaw: 0.6 - c.x * 0.085, turn: -0.34, p: walk * c.beat + c.phase, k: 1 });
    });
    strand.position.x = -(run % WAVE) - 6;
    cut.constant = 2.8 * spread;
    yarn.position.set(2.8 * spread, 0.38 + abs(sin(walk * 0.7)) * 0.05, 1.95);
    yarn.rotation.set(0, 0, -run / 0.38);
    for (const d of daisies) d.position.x = ((d.home - run) % LAP + LAP) % LAP - LAP / 2;
  } },
  walker: { up: 0.42, y: 0.8, half: 1.18, frame(v) {
    const { c, yaw, dist } = herd[v.el.dataset.n];
    ground.visible = true;
    act(c, { yaw, turn: yaw * -0.3, p: dist, k: pace, grounded: true });
  } },
  ball: { up: 0.42, y: 0.36, half: 0.56, frame() {
    ground.visible = yarn.visible = true;
    yarn.position.set(0, 0.38, 0);
    yarn.quaternion.copy(ball.spin);
  } },
  peep: { up: 0.1, y: 0.95, half: 1.2, who: ['pink'], frame() {
    const lean = sin(time * 1.5);
    act(cast.pink, { spring: 0.2, x: -0.12 + lean * 0.07, y: -0.05, yaw: 0.2, roll: -0.2 - lean * 0.05, turn: -0.1 });
  } },
  over: { up: 0.12, y: 0.95, half: 1.3, who: ['yellow'], frame() {
    act(cast.yellow, { spring: 0, yaw: -0.98, roll: 0.2 + sin(time * 1.4) * 0.03, turn: 0.42, x: 0.08 });
    cast.yellow.legs.forEach(({ joint }, i) => { joint.rotation.x = i < 2 ? -0.75 : 0.25 + sin(time * 7 + i * PI) * 0.45; });
  } },
  up: { up: 0.05, y: 1.45, half: 0.85, who: ['pink'], frame() {
    act(cast.pink, { spring: 0, y: sin(time * 1.6) * 0.04, yaw: sin(time * 0.7) * 0.12 });
  } },
  grip: { up: 0, y: -0.06, half: 0.21, frame() {
    paws.visible = true;
  } },
  feed: { up: 0.14, y: 2.1, half: 2.43, wide: 2.1, who: ['bottle', 'yellow'], frame() {
    ground.visible = true;
    act(cast.bottle, { x: -0.95, yaw: 0.85, turn: -0.2 });
    cast.bottle.arms[1].upper.rotation.set(-0.55 + sin(time * 5) * 0.03, 0, 0.1);
    cast.bottle.arms[1].fore.rotation.set(-0.35, 0, 0);
    cast.bottle.head.rotation.x = 0.12;
    act(cast.yellow, { x: 0.98, z: 0.35, yaw: -0.95, turn: 0.15 });
    cast.yellow.head.rotation.x = -0.24 + sin(time * 5) * 0.05;
  } },
  pray: { up: 0.14, y: 2.1, half: 2.43, wide: 2, who: ['puffs', 'pink'], frame() {
    ground.visible = true;
    act(cast.puffs, { x: -0.75, yaw: 0.3, asleep: true });
    for (const { upper, fore, side } of cast.puffs.arms) { upper.rotation.set(-0.75, 0, side * -0.05); fore.rotation.set(-1.25, 0, side * -0.62); }
    cast.puffs.head.rotation.x = 0.16;
    act(cast.pink, { x: 0.95, z: 0.3, yaw: -0.35, asleep: true });
    cast.pink.head.rotation.x = 0.16;
  } },
  off: { up: 0.14, y: 2.1, half: 2.45, wide: 2.1, who: ['pack', 'blue'], frame() {
    ground.visible = true;
    act(cast.pack, { x: 0.65, yaw: 0.6, turn: -0.3, p: walk, k: 1 });
    act(cast.blue, { x: -0.95, z: 0.4, yaw: 0.7, turn: -0.35, p: walk * 1.3, k: 1 });
  } },
  finale: { up: 0.07, y: 2.24, half: 2.46, wide: 3.75, who: Object.keys(cast), frame(v) {
    const spread = clamp(v.cam.aspect / 2.1, 0.94, 1.3);
    everyone.forEach((c) => act(c, { x: c.x * spread, z: c.z * 0.6, yaw: c.x * -0.09 }));
    wave(cast.bottle.arms[0], time);
    wave(cast.puffs.arms[0], time + 0.3);
    wave(cast.pack.arms[1], time + 0.6);
    wave(cast.pony.arms[0], time + 0.9);
  } },
};

const views = [...document.querySelectorAll('canvas[data-act]')].map((el) => ({ el, ctx: el.getContext('2d'), act: acts[el.dataset.act], name: el.dataset.act, cam: new THREE.PerspectiveCamera(22, 1, 0.1, 100), on: false }));
let sharp = min(devicePixelRatio, 2);
const measure = () => {
  let w = 1, h = 1;
  for (const v of views) {
    const cw = v.el.clientWidth, ch = v.el.clientHeight, { up, x = 0, y, half, wide = 0 } = v.act;
    v.el.width = max(1, round(cw * sharp));
    v.el.height = max(1, round(ch * sharp));
    w = max(w, v.el.width);
    h = max(h, v.el.height);
    v.cam.aspect = cw / ch || 1;
    const far = max(half / HALF, wide / (HALF * v.cam.aspect));
    v.cam.position.set(x, y + far * up, far);
    v.cam.lookAt(x, y, 0);
    v.cam.updateProjectionMatrix();
    v.cam.updateMatrixWorld();
    v.foot = (1 - new THREE.Vector3(0, 0, 0).project(v.cam).y) / 2 * ch;
  }
  renderer.setSize(w, h, false);
};
const shoot = (v) => {
  const { width: w, height: h } = v.el;
  clear();
  v.act.frame(v);
  renderer.setViewport(0, 0, w, h);
  renderer.setScissor(0, 0, w, h);
  renderer.render(scene, v.cam);
  v.ctx.clearRect(0, 0, w, h);
  v.ctx.drawImage(gl, 0, gl.height - h, w, h, 0, 0, w, h);
};

const wool = document.querySelector('.yarn'), team = document.querySelector('.herd'), STEP = 6;
const ballView = views.find((v) => v.name === 'ball'), walkers = views.filter((v) => v.name === 'walker');
const svgNode = (tag, attrs, ...kids) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};
const finale = document.querySelector('.trio');
let pieces = [], spots = [], at = 0, home = 0;

const lay = () => {
  const box = main.getBoundingClientRect(), w = box.width;
  let px = w * 0.9, py = hero.offsetHeight - 4, from = 0;
  spots = [];
  pieces = [...document.querySelectorAll('[data-way]')].map((el) => {
    const r = el.getBoundingClientRect(), x = w * (w < 700 && el.matches('.head') ? 95 : el.dataset.way) / 100, y = r.top - box.top + r.height * (el.dataset.at ?? 50) / 100;
    const h = (y - py) * 0.62, d = `M${px} ${py}C${px} ${py + h} ${x} ${y - h} ${x} ${y}`, line = svgNode('path', { d, class: 'mid' });
    const svg = svgNode('svg', { viewBox: `0 ${py - 10} ${w} ${y - py + 20}`, style: `top:${py - 10}px;height:${y - py + 20}px` }, svgNode('path', { d, class: 'low' }), line, svgNode('path', { d, class: 'shine' }));
    const len = line.getTotalLength(), piece = { svg, from, len };
    for (let l = (STEP - from % STEP) % STEP; l < len; l += STEP) { const p = line.getPointAtLength(l); spots.push([p.x, p.y]); }
    svg.style.strokeDasharray = `${len} ${len + 20}`;
    from += len;
    [px, py] = [x, y];
    return piece;
  });
  home = finale.getBoundingClientRect().top - box.top + finale.clientHeight * 0.15;
  wool.replaceChildren(...pieces.map((p) => p.svg));
};
const spot = (l) => spots[clamp(round(l / STEP), 0, spots.length - 1)];
const goal = () => {
  const y = scrollY + innerHeight * 0.6 - main.offsetTop;
  let lo = 0, hi = spots.length - 1;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (spots[mid][1] < y) lo = mid + 1; else hi = mid; }
  return lo * STEP;
};
const heading = (l) => { const [ax, ay] = spot(l + 14), [cx, cy] = spot(l - 14); return atan2(ax - cx, max(0.1, ay - cy)); };
const axis = new THREE.Vector3(), step = new THREE.Quaternion();

const follow = (gap) => {
  if (!gap) return;
  const before = at, left = goal() - at;
  at += left * (1 - Math.exp(-gap / 0.13));
  if (abs(left) < 1) at = goal();
  const moved = at - before;
  pace = lerp(pace, moved / gap > 15 ? 1 : 0, 1 - Math.exp(-gap / 0.12));
  for (const p of pieces) {
    const rest = max(0, min(p.len, calm ? 0 : p.from + p.len - at));
    if (rest === p.rest) continue;
    p.rest = rest;
    p.svg.style.strokeDashoffset = rest;
    p.svg.style.visibility = rest === p.len ? 'hidden' : '';
  }
  const size = ballView.el.clientWidth, [bx, by] = spot(at), way = heading(at);
  axis.set(cos(way), 0, -sin(way));
  ball.spin.premultiply(step.setFromAxisAngle(axis, moved / size * 2.6));
  ballView.el.style.transform = `translate(${bx - size / 2}px, ${by - ballView.foot}px)`;
  const wide = walkers[0].el.clientWidth;
  walkers.forEach((v, i) => {
    const l = at - wide * (0.62 + i * 0.74), [x, y] = spot(l), h = herd[i];
    h.yaw += (heading(l) - h.yaw) * (1 - Math.exp(-gap / 0.1));
    h.dist = l / wide * 7.5;
    v.el.style.transform = `translate(${x - wide / 2}px, ${y - v.foot}px)`;
    v.el.style.opacity = l > 10 && y < home ? '' : 0;
    v.el.style.zIndex = round(y);
  });
  team.classList.toggle('out', at > 20);
};

let last = 0, slow = 0, frames = 0, nextHop = 3.2;
const loop = (now) => {
  const gap = min((now - last) / 1000 || 0, 0.05);
  if (++frames > 40) {
    slow = slow * 0.95 + (now - last) * 0.05;
    if (slow > 26 && sharp > 1) { sharp = max(1, sharp - 0.4); slow = frames = 0; measure(); }
  }
  last = now;
  time += gap;
  walk += gap * 6.4;
  const live = views.filter((v) => v.on);
  if (time > nextHop) {
    const who = live.flatMap((v) => v.act.who ?? []);
    if (who.length) cast[who[floor(Math.random() * who.length)]].hop = time;
    nextHop = time + 1.6 + Math.random() * 1.6;
  }
  follow(gap);
  const roaming = pace > 0.02 || abs(goal() - at) > 1;
  live.forEach((v, i) => {
    const path = v.name === 'walker' || v.name === 'ball';
    if (path && at <= 20) return;
    if (v.name === 'hero' || (frames + i) % (path && !roaming ? 4 : 2) === 0) shoot(v);
  });
  requestAnimationFrame(loop);
};

const still = () => { time = 5; follow(1); views.filter((v) => v.on).forEach(shoot); };
const seen = new IntersectionObserver((list) => {
  for (const e of list) views.find((v) => v.el === e.target).on = e.isIntersecting;
  if (calm && spots.length) still();
}, { rootMargin: '60px' });
new ResizeObserver(() => {
  const first = !spots.length;
  measure();
  lay();
  if (calm) still();
  else if (first) requestAnimationFrame(loop);
}).observe(main);
views.forEach((v) => seen.observe(v.el));

addEventListener('pointermove', (e) => { look.x = e.clientX / innerWidth * 2 - 1; look.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
const aim = new THREE.Vector3();
main.addEventListener('click', (e) => {
  const v = views.find((o) => o.el === e.target && o.act.who);
  if (!v) return;
  clear();
  v.act.frame(v);
  const box = v.el.getBoundingClientRect();
  const [near] = everyone.filter((c) => c.holder.visible).map((c) => {
    aim.copy(c.holder.position).setY(c.tall < 1 ? 0.95 : 2.1).project(v.cam);
    return { c, far: hypot((aim.x + 1) / 2 * box.width - (e.clientX - box.left), (1 - aim.y) / 2 * box.height - (e.clientY - box.top)) };
  }).sort((a, b) => a.far - b.far);
  if (time - near.c.hop > 0.7) near.c.hop = time;
});
document.querySelector('.menu').addEventListener('click', (e) => { if (e.target.closest('a')) e.currentTarget.hidePopover(); });
document.querySelector('.map button').addEventListener('click', (e) => {
  const map = document.createElement('iframe');
  map.title = 'Google map showing 2 Sering Street, Die Heuwel';
  map.src = 'https://www.google.com/maps?q=2+Sering+Street,+Die+Heuwel,+Emalahleni&output=embed';
  e.target.parentElement.replaceChildren(map);
});
