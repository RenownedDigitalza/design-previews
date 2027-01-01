import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { small, limb, node, join, wave, makeLamb, makeKid, makePaws, makeTree, makeCross } from './models.js';

const { sin, cos, abs, max, min, PI, atan2, hypot, round, floor, exp } = Math;
const { clamp, lerp, smoothstep } = THREE.MathUtils;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const back = document.documentElement.classList.contains('back');
const pick = (q) => document.querySelector(q);
const main = pick('main'), intro = pick('.intro');
const HALF = Math.tan(THREE.MathUtils.degToRad(11));
const rest = () => new Promise((r) => { requestAnimationFrame(() => setTimeout(r)); });
const hello = await window.hello;
await rest();

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.shadowMap.enabled = true;
renderer.setScissorTest(true);
const gl = renderer.domElement;
const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.5;
scene.add(new THREE.HemisphereLight(0xffffff, 0xfff0cf, 1.15));
const sun = new THREE.DirectionalLight(0xfffaf0, 2.2);
sun.position.set(-5, 9, 7);
sun.castShadow = true;
sun.shadow.autoUpdate = false;
sun.shadow.mapSize.set(768, 768);
Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 5, bottom: -4, near: 1, far: 26 });
sun.shadow.radius = 5;
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.03;
const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 40).rotateX(-PI / 2), new THREE.ShadowMaterial({ color: 0x7a4a00, opacity: 0.3 }));
ground.receiveShadow = true;
scene.add(sun, ground);

const cast = {};
const enter = async (name, make, x, z, beat) => {
  const c = Object.assign(make(), { name, x, z, beat, order: Object.keys(cast).length });
  c.phase = c.order * 1.7;
  c.holder = join(new THREE.Group(), c.root);
  c.holder.rotation.order = 'ZYX';
  cast[name] = c;
  scene.add(c.holder);
  await rest();
};
await enter('bottle', () => makeKid('bottle'), -2.75, -0.7, 1);
await enter('puffs', () => makeKid('puffs'), -0.95, -0.9, 1.04);
await enter('pack', () => makeKid('pack'), 0.85, -0.8, 0.97);
await enter('pony', () => makeKid('pony'), 2.5, -0.7, 1.02);
await enter('blue', () => makeLamb(0xc5e2ee, 0xf2789f), 1.75, 1.15, 1.27);
await enter('pink', () => makeLamb(0xf8c8d4, 0x1f9d99), -0.1, 1.15, 1.36);
await enter('yellow', () => makeLamb(0xf6ec8c, 0xf2789f), -1.95, 1.15, 1.3);
await enter('jesus', () => makeKid('jesus'), 0, 0, 1);
const kids = ['bottle', 'puffs', 'pack', 'pony'], herd = ['blue', 'pink', 'yellow'].map((name) => ({ name, yaw: 0, hops: {} }));

const paws = makePaws();
paws.scale.setScalar(0.56);
const cross = makeCross();
const meadow = join(new THREE.Group(), ...Array.from({ length: 16 }, (_, i) => {
  const petals = Array.from({ length: 6 }, (_, j) => small(i % 2 ? 0xf9a9c0 : 0xffffff, cos(j * PI / 3) * 0.12, 0.34 + sin(j * PI / 3) * 0.12, 0, 0.075, 0.075, 0.03));
  const plant = i % 4 === 3 ? makeTree(floor(i / 4) % 3)
    : node([...petals, small(i % 2 ? 0xffffff : 0xf2789f, 0, 0.34, 0.03, 0.06, 0.06, 0.035), limb(0x4f9d55, 0.022, 0.28, 0, 0.3, -0.03), small(0x4f9d55, 0.07, 0.1, 0, 0.08, 0.03, 0.04, 0, 0, 0.5)]);
  if (i % 4 === 3) plant.scale.setScalar(1.2);
  plant.position.z = i % 4 === 3 ? -4.6 : [-2.6, -3.4, -2.2][i % 4];
  return plant;
}));
scene.add(paws, cross, meadow);

const jump = (u) => {
  if (u <= 0 || u >= 1) return [0, 0];
  if (u < 0.2) return [0, -0.2 * sin((u / 0.2) * PI / 2)];
  if (u < 0.62) { const a = (u - 0.2) / 0.42; return [sin(a * PI), 0.16 * cos(a * PI * 0.9) * (1 - a * 0.4)]; }
  const b = (u - 0.62) / 0.38;
  return [0, -0.2 * cos(b * PI * 2.5) * (1 - b) ** 2];
};
const look = { x: 0, y: 0 };
const held = window.held ?? { time: 0, walk: 0, flow: 0, trot: 0 };
let time = held.time, walk = held.walk, flow = held.flow, stride = calm || scrollY > 6 ? 0 : 1, doors = calm || back ? -9 : Infinity, hops = {};

const act = (c, { x = 0, y = 0, z = 0, yaw = 0, roll = 0, turn = 0, p = 0, k = 0, size = 1, asleep = false, spring = 1 }) => {
  const [lift, press] = jump((time - (hops[c.name] ?? -9)) / 0.95);
  c.pose(p, time, k);
  c.holder.visible = true;
  c.holder.position.set(x, y + lift * spring * 0.85 * (c.tall < 1 ? 1.15 : 0.75), z);
  c.holder.scale.set((1 - press * 0.55) * size, (1 + press) * size, (1 - press * 0.55) * size);
  c.holder.rotation.set(0, yaw, roll);
  c.head.rotation.y = turn + look.x * 0.18 + sin(time * 0.6 + c.order) * 0.08;
  const wink = (time + c.order * 0.83) % 3.9, lid = asleep ? 0 : wink < 0.16 ? abs(wink - 0.08) / 0.08 : 1;
  for (const { eye, pupil, shut } of c.eyes) {
    eye.visible = lid > 0.2;
    shut.visible = !eye.visible;
    eye.scale.y = lid;
    pupil.position.set(-0.012 + look.x * 0.02, look.y * -0.02, 0);
  }
};
const arrival = (i) => calm ? 0 : (1 - clamp((time - doors - 0.13 * i) / 1.7, 0, 1)) ** 3 * -11;

let road = 62;
const acts = {
  hero: { up: 0.13, wide: 3.75, top: 4.65, who: kids, auto: kids, frame(v) {
    const run = flow / v.unit, lap = max(20, v.el.clientWidth / v.unit + 6);
    ground.visible = meadow.visible = true;
    kids.forEach((name, i) => {
      const c = cast[name];
      act(c, { x: c.x * v.spread + arrival(3 - i), z: c.z, yaw: lerp(0.1, 0.6, stride) - c.x * 0.085, turn: -0.34 * stride, p: walk * c.beat + c.phase, k: stride });
    });
    if (stride < 0.5) wave(cast.pack.arms[1], time);
    meadow.children.forEach((d, i) => { d.position.x = ((i * lap / 16 - run) % lap + lap) % lap - lap / 2; });
  } },
  walker: { frame(v) {
    const h = herd[v.el.dataset.n], c = cast[h.name];
    ground.visible = true;
    act(c, { x: v.x, yaw: h.yaw, turn: h.yaw * -0.35, p: trot + walk * c.beat + c.phase, k: h.pace, spring: 0.8 });
  } },
  peep: { up: 0.1, y: 0.95, half: 1.2, who: ['pink'], auto: ['pink'], frame() {
    const lean = sin(time * 1.5);
    act(cast.pink, { spring: 0.2, x: -0.12 + lean * 0.07, y: -0.05, yaw: 0.2, roll: -0.2 - lean * 0.05, turn: -0.1 });
  } },
  up: { up: 0.05, y: 1.45, half: 0.85, who: ['pink'], auto: ['pink'], frame() {
    act(cast.pink, { spring: 0, y: sin(time * 1.6) * 0.04, yaw: sin(time * 0.7) * 0.12 });
  } },
  grip: { up: 0, y: -0.06, half: 0.21, frame() { paws.visible = true; } },
  feed: { up: 0.14, y: 2.1, half: 2.43, wide: 2.1, who: ['bottle', 'yellow'], auto: ['yellow'], frame() {
    ground.visible = true;
    act(cast.bottle, { x: -0.95, yaw: 0.85, turn: -0.2 });
    cast.bottle.arms[1].upper.rotation.set(-0.55 + sin(time * 5) * 0.03, 0, 0.1);
    cast.bottle.arms[1].fore.rotation.set(-0.35, 0, 0);
    cast.bottle.head.rotation.x = 0.12;
    act(cast.yellow, { x: 0.98, z: 0.35, yaw: -0.95, turn: 0.15 });
    cast.yellow.head.rotation.x = -0.24 + sin(time * 5) * 0.05;
  } },
  pray: { up: 0.14, y: 2.35, half: 2.75, wide: 3.05, who: ['puffs', 'pink'], auto: ['pink'], frame() {
    ground.visible = cross.visible = true;
    cross.position.set(1.6, 0, -1.7);
    act(cast.jesus, { x: 0.2, z: -0.35, size: 1.36, yaw: -0.12, turn: -0.12 });
    const [far, near] = cast.jesus.arms;
    far.upper.rotation.set(-0.5, 0, -0.75);
    far.fore.rotation.set(-0.5, 0, 0.1);
    near.upper.rotation.set(-0.35, 0, 0.95 + sin(time * 1.2) * 0.04);
    near.fore.rotation.set(-0.35, 0, 0.35);
    act(cast.puffs, { x: -1.72, z: 0.5, yaw: 0.5, asleep: true });
    for (const { upper, fore, side } of cast.puffs.arms) { upper.rotation.set(-0.75, 0, side * -0.05); fore.rotation.set(-1.25, 0, side * -0.62); }
    cast.puffs.head.rotation.x = 0.16;
    act(cast.pink, { x: 1.75, z: 0.6, yaw: -0.4, asleep: true });
    cast.pink.head.rotation.x = 0.16;
  } },
  off: { up: 0.14, y: 2.1, half: 2.45, wide: 2.1, who: ['pack', 'blue'], auto: ['blue'], frame() {
    ground.visible = true;
    act(cast.pack, { x: 0.65, yaw: 0.6, turn: -0.3, p: time * 6.4, k: 1 });
    act(cast.blue, { x: -0.95, z: 0.4, yaw: 0.7, turn: -0.35, p: time * 8.3, k: 1 });
  } },
  finale: { up: 0.13, wide: 3.75, top: 4.65, who: kids, auto: kids, frame(v) {
    ground.visible = true;
    for (const name of kids) act(cast[name], { x: cast[name].x * v.spread, z: cast[name].z, yaw: cast[name].x * -0.09 });
    wave(cast.bottle.arms[0], time);
    wave(cast.puffs.arms[0], time + 0.3);
    wave(cast.pack.arms[1], time + 0.6);
    wave(cast.pony.arms[0], time + 0.9);
  } },
};

const views = [...document.querySelectorAll('canvas[data-act]')].map((el) => ({ el, ctx: el.getContext('2d'), act: acts[el.dataset.act], name: el.dataset.act, cam: new THREE.PerspectiveCamera(22, 1, 0.1, 100), hops: {}, on: false }));
const walkers = views.filter((v) => v.name === 'walker'), [start, end] = ['hero', 'finale'].map((n) => views.find((v) => v.name === n));
walkers.forEach((v, i) => { v.hops = herd[i].hops; v.on = true; v.x = i * 5 - 5; });
const spotted = new THREE.Vector3();
const seat = (v, x, z) => {
  spotted.set(x, 0, z).project(v.cam);
  return [(spotted.x + 1) / 2 * v.el.clientWidth, (1 - spotted.y) / 2 * v.el.clientHeight];
};
const aimAt = (v, x, y, half, up) => {
  const far = half / HALF;
  v.cam.position.set(x, y + far * up, far);
  v.cam.lookAt(x, y, 0);
  v.cam.updateMatrixWorld();
};
const WALK = 1.75;
const stand = (v, up) => { aimAt(v, v.x, 1.28, WALK, up); v.foot = seat(v, v.x, 0)[1]; };
let sharp = min(devicePixelRatio, 2);
const measure = () => {
  let w = 1, h = 1;
  road = parseFloat(getComputedStyle(main).getPropertyValue('--path'));
  for (const v of views) {
    const cw = v.el.clientWidth, ch = v.el.clientHeight, { up, y, half, wide = 0, top } = v.act;
    v.el.width = max(1, round(cw * sharp));
    v.el.height = max(1, round(ch * sharp));
    w = max(w, v.el.width);
    h = max(h, v.el.height);
    v.cam.aspect = cw / ch || 1;
    v.cam.updateProjectionMatrix();
    if (top) {
      const floorGap = road * 0.62 + 14;
      v.unit = min(cw / (wide * 2), (ch - floorGap) / top);
      v.spread = clamp(cw / v.unit / 9, 1, 1.4);
      aimAt(v, 0, ch / 2 / v.unit - floorGap / v.unit, ch / 2 / v.unit, up);
    } else if (v.name !== 'walker') aimAt(v, 0, y, max(half, wide / v.cam.aspect), up);
  }
  const tile = walkers[0].el.width;
  renderer.setSize(max(w, tile * 3), h + tile, false);
};
const sheet = [];
const paste = () => {
  for (const [v, x, y] of sheet) {
    const { width: w, height: h } = v.el;
    v.ctx.clearRect(0, 0, w, h);
    v.ctx.drawImage(gl, x, gl.height - y - h, w, h, 0, 0, w, h);
    if (v.el.style.background) v.el.style.background = '';
    v.drawn = true;
  }
  sheet.length = 0;
};
const shoot = (list) => {
  let x = 0, y = 0, tall = 0;
  const flock = list.filter((v) => v.name === 'walker');
  const draw = (v) => {
    hops = v.hops;
    v.act.frame(v);
  };
  for (const v of list) {
    const { width: w, height: h } = v.el;
    if (x + w > gl.width) [x, y, tall] = [0, y + tall, 0];
    if (y + h > gl.height) { paste(); x = y = tall = 0; }
    const next = flock.indexOf(v);
    if (next < 1) {
      for (const name in cast) cast[name].holder.visible = false;
      meadow.visible = paws.visible = cross.visible = ground.visible = false;
      (next ? [v] : flock).forEach(draw);
    }
    sun.shadow.needsUpdate = next < 1;
    renderer.setViewport(x, y, w, h);
    renderer.setScissor(x, y, w, h);
    renderer.render(scene, v.cam);
    sheet.push([v, x, y]);
    x += w;
    tall = max(tall, h);
  }
  paste();
};

const trail = pick('.path'), grove = pick('.grove'), STEP = 6;
const svgNode = (tag, attrs, ...inside) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...inside);
  return el;
};
let spots = [], route, moving = [], paving = [], strip, beat = 1, shown = -1, settled = false, ahead = [], movers = [];
const gentle = (dx, dy) => {
  let best = [0, 0, 0];
  for (let a = 0.16; a < 0.6; a += 0.04) {
    for (let b = 0.06; b < 0.5; b += 0.04) {
      let bend = 0;
      const ax = 3 * (dx / 2 - dx * b), ay = 3 * (dy / 2 - dy * a), sx = 3 * dx * b, sy = 3 * dy * a;
      for (let t = 0; t <= 1; t += 0.04) {
        const u = 1 - t, vx = 2 * u * t * ax + t * t * sx, vy = u * u * sy + 2 * u * t * ay;
        const wx = 2 * (u * ax + t * (sx - ax)), wy = 2 * (u * (ay - sy) - t * ay);
        bend = max(bend, abs(vx * wy - vy * wx) / (hypot(vx, vy) ** 3 + 1e-6));
      }
      if (1 / bend > best[2]) best = [a, b, 1 / bend];
    }
  }
  return best;
};
const lay = () => {
  const box = main.getBoundingClientRect(), w = box.width, W = road, margin = max(20, (w - 1180) / 2);
  const lane = parseFloat(getComputedStyle(main).getPropertyValue('--lane')), edge = max(lane - W * 0.6 - 4, margin - lane / 2 - 10);
  const slab = round(W * 0.52), gapWide = 3, one = slab + gapWide;
  beat = one * 6;
  const feet = (v) => { const r = v.el.getBoundingClientRect(); return herd.map(({ name }) => { const [x, y] = seat(v, cast[name].x * v.spread, 1.15); return [r.left - box.left + x, r.top - box.top + y]; }); };
  const from = feet(start), to = feet(end), yh = from[0][1], yf = to[0][1];
  const blocks = [...document.querySelectorAll('[data-side]')].map((el) => {
    const r = el.getBoundingClientRect(), { side, way } = el.dataset;
    return { free: way && w > 1000, x: way && w > 1000 ? w * way / 100 : side === 'r' ? w - edge : edge, top: r.top - box.top, bottom: r.bottom - box.top };
  });
  const R = min(170, W * 1.15), D = R * 1.75, first = blocks[0].x, fold = max(innerHeight - main.offsetTop + 80, yh + D), away = -W * 1.2;
  const lines = [[`M${-W} ${yh}H${first - R}`, yh, yh], [`M${first - R} ${yh}C${first - R * 0.35} ${yh} ${first} ${yh + D * 0.42} ${first} ${yh + D}V${fold}`, yh, fold]];
  let x = first, y = fold;
  const bend = (nx, ny) => {
    if (abs(nx - x) > W * 5.6) {
      const far = nx - x, drop = ny - y, ax = x + far * 0.29, ay = y + drop * 0.64, bx = nx - far * 0.29, by = ny - drop * 0.64, lean = far * 0.2;
      lines.push([`M${x} ${y}C${x} ${y + drop * 0.42} ${ax - far * 0.15} ${ay} ${ax} ${ay}C${ax + lean} ${ay} ${bx - lean} ${by} ${bx} ${by}C${bx + far * 0.15} ${by} ${nx} ${ny - drop * 0.42} ${nx} ${ny}`, y, ny]);
      [x, y] = [nx, ny];
      return;
    }
    const dx = nx - x, dy = ny - y, [a, b] = gentle(abs(dx), dy), mx = x + dx / 2, my = y + dy / 2;
    lines.push([`M${x} ${y}C${x} ${y + dy * a} ${mx - dx * b} ${my} ${mx} ${my}S${nx} ${ny - dy * a} ${nx} ${ny}`, y, ny]);
    [x, y] = [nx, ny];
  };
  const sway = ({ bottom, free }) => {
    const tall = bottom - y, waves = tall < 130 ? 0 : max(1, round(tall / W / 4)), half = tall / waves / 2, q = half * 0.5;
    let d = `M${x} ${y}`, out = (x > w / 2 ? 1 : -1) * min(free ? W * 0.6 : edge - W * 0.44, W * 0.6, half * half / W / 6);
    for (let i = 0; i < waves; i++) {
      const top = y + i * half * 2;
      d += `C${x} ${top + q} ${x + out} ${top + half - q} ${x + out} ${top + half}S${x} ${top + half * 2 - q} ${x} ${top + half * 2}`;
      if (free) out = -out;
    }
    lines.push([waves ? d : `${d}V${bottom}`, y, bottom]);
    y = bottom;
  };
  for (const b of blocks) {
    if (b.x !== x) bend(b.x, max(b.top, y + 120));
    if (b.bottom > y) sway(b);
  }
  bend(away, y + 150);
  lines.push([`M${away} ${y}V${yf - R}Q${away} ${yf} ${away + R} ${yf}`, y, yf]);
  lines.push([`M${away + R} ${yf}H${w + W}`, yf, yf]);

  let length = 0, lastFlat = 0;
  spots = [];
  paving = [];
  shown = -1;
  const pieces = lines.map(([d, a, b], i) => {
    const line = svgNode('path', { d: i ? d : `M${-W} ${yh}H${first - R + beat}` }), len = line.getTotalLength() - (i ? 0 : beat), phase = length % beat, tall = b - a + W * 2 + 40;
    const layer = (kind, width, dash) => svgNode('path', { d: line.getAttribute('d'), class: kind, 'stroke-width': width, ...(dash && { 'stroke-dasharray': dash, 'stroke-dashoffset': phase }), ...(kind === 'under' && { transform: 'translate(0 3)' }) });
    const dashed = [layer('under', W, `${slab} ${gapWide}`), layer('slab', W, `${slab} ${gapWide}`), layer('tint', W, `0 ${one} ${slab} ${one * 2 - slab}`), layer('seam', 3, `${slab} ${one * 2 - slab}`)];
    const svg = svgNode('svg', { viewBox: `0 ${a - W - 20} ${w + (i ? 0 : beat)} ${tall}`, style: `${i ? '' : `width:${w + beat}px;`}top:${a - W - 20}px;height:${tall}px` }, layer('verge', W * 1.2), layer('bed', W + 6), ...dashed);
    if (i === 1) moving = dashed;
    if (i > 1) paving.push(...dashed.map((m) => [m, phase]));
    if (i === lines.length - 1) lastFlat = length;
    for (let l = (STEP - length % STEP) % STEP; l < len; l += STEP) { const p = line.getPointAtLength(l); spots.push([p.x, p.y]); }
    length += len;
    if (i) return svg;
    strip = svg;
    const clip = document.createElement('div');
    clip.style.width = `${first - R}px`;
    clip.style.height = `${yh + W * 2}px`;
    clip.append(svg);
    return clip;
  });
  trail.replaceChildren(...pieces);

  const top = main.offsetTop, limit = document.documentElement.scrollHeight - innerHeight, turn = first - R + W;
  route = { bend: turn % beat, unit: W * 2.1 / (WALK * 2), from: from.map(([fx]) => min(fx, first - R) + W), to: to.map(([tx]) => lastFlat + tx - away - R) };
  const lo = floor(turn / STEP), hi = floor(lastFlat / STEP), eye = innerHeight * 0.6 - top, sets = min(420, innerHeight * 0.55);
  const home = min(limit, yf - end.el.clientHeight * 0.4 + top - innerHeight * 0.7), rush = home - max(700, innerHeight * 0.95);
  const reach = [];
  for (let px = 0, i = lo; px <= limit + STEP; px += STEP) {
    while (i < hi && spots[i][1] < px + eye) i++;
    reach.push(i * STEP);
  }
  const at = (px) => reach[clamp(round(px / STEP), 0, reach.length - 1)], leave = at(sets), hurry = at(rush);
  let far = 0;
  const plan = reach.map((l, i) => {
    const px = i * STEP;
    far = max(far, px < sets ? lerp(route.from[0], leave, px / sets) : px > rush ? lerp(hurry, route.to[0], min(1, (px - rush) / (home - rush))) : l);
    return far;
  });
  const wide = round(min(240, w * 0.4) / STEP);
  ahead = plan.map((_, i) => {
    const n = min(wide, i, plan.length - 1 - i);
    let sum = 0;
    for (let k = -n; k <= n; k++) sum += plan[i + k];
    return sum / (n * 2 + 1);
  });
  movers = [...document.querySelectorAll('.stop, .photos img, .peek')].map((el) => ({ el, top: el.getBoundingClientRect().top - box.top }));
  plant(w, W, yh + W * 1.4, yf);
};

const plant = (w, W, roof, base) => {
  const box = main.getBoundingClientRect(), solid = [...document.querySelectorAll('.rating, .facts li, h2, .head p, .stop, .steps, .scene, .day li, .photos, .peek, .more, .ticks, .map, .leads, .team, .swipe, .trio')].map((el) => {
    const r = el.getBoundingClientRect(), pad = el.matches('canvas') ? r.width * -0.1 : 10;
    return [r.left - box.left - pad, r.top - box.top - 10, r.right - box.left + pad, r.bottom - box.top + 10];
  });
  const grown = [], hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  const tw = W * 1.15, th = tw * 1.25, near = spots.filter((_, i) => i % 4 === 0);
  for (let y = roof + th; y < base - W; y += 18) {
    const row = near.filter(([, sy]) => abs(sy - y) < W * 2.4);
    for (let i = 0; i <= 16; i++) {
      const x = w * (grown.length % 2 ? 16 - i : i) / 16, kind = (grown.length * 2 + 1) % 3, tall = kind === 2 ? th * 0.36 : th * 0.92;
      const spot = [x - tw * 0.38, y - tall, x + tw * 0.38, y];
      const away = min(...row.map(([sx, sy]) => hypot(max(spot[0] - sx, 0, sx - spot[2]), max(spot[1] - sy, 0, sy - spot[3]))));
      if (away < W / 2 + 13 || away > W * 0.95 || solid.some((q) => hit(spot, q)) || grown.some((g) => hypot(g.cx - x, g.cy - y) < th * 1.25)) continue;
      grown.push({ kind, cx: x, cy: y, x: x - tw / 2, y: y - th * 0.97 });
    }
  }
  grove.replaceChildren(...grown.map(({ kind, x, y }) => {
    const tree = new Image(240, 300);
    tree.src = `media/tree-${kind}.webp`;
    tree.alt = '';
    tree.style.transform = `translate(${x}px, ${y}px)`;
    return tree;
  }));
};

const along = (list, l, mix) => { const s = clamp(l / STEP, 0, list.length - 1), i = floor(s); return mix(list[i], list[min(i + 1, list.length - 1)], s - i); };
const spot = (l) => along(spots, l, (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]);
const goal = () => along(ahead, calm ? 0 : scrollY, lerp);
const heading = (l) => { const [ax, ay] = spot(l + 14), [cx, cy] = spot(l - 14); return atan2(ax - cx, max(0.1, ay - cy)); };

let at = 0, speed = 0, pull = 0, trot = held.trot;
const follow = (gap) => {
  const before = at, aim = goal();
  at += (aim - at) * (1 - exp(-gap / 0.1));
  if (abs(aim - at) < 0.2) at = aim;
  const moved = at - before;
  const { from, to, unit } = route, home = 1 - smoothstep(at, from[0], from[0] + 260), done = smoothstep(at, to[0] - 320, to[0]);
  pull = lerp(pull, max(0, moved) / gap, 1 - exp(-gap / 0.12));
  speed = lerp(speed, smoothstep(moved / gap, 4, 60), 1 - exp(-gap / 0.1));
  trot += gap * 11 * (1 - exp(-pull / unit * 0.29));
  walkers.forEach((v, i) => {
    const h = herd[i], c = cast[h.name];
    const behind = lerp(lerp(i * unit * 1.75, from[0] - from[i], home), to[0] - to[i], done), l = at - behind, [x, y] = spot(l);
    const scale = lerp(lerp(unit, start.unit, home), end.unit, done) / unit, flat = max(home, done);
    stand(v, lerp(0.42, 0.13, flat));
    const facing = lerp(lerp(heading(l) * 0.68, 0.6 - c.x * 0.085, home), c.x * -0.09, done);
    h.yaw += (facing - h.yaw) * (1 - exp(-gap / 0.1));
    h.pace = max(speed, stride);
    h.x = x + arrival(i) * unit * scale;
    h.y = y;
    h.scale = scale;
    v.el.style.transform = `translate(${h.x - v.el.clientWidth / 2 * scale}px, ${y - v.foot * scale}px) scale(${scale})`;
    v.el.style.zIndex = round(y) + i;
  });
  for (const { el, top } of movers) el.classList.toggle('clear', calm || herd[0].y > top - 170);
};

const arrows = { ArrowDown: 1, ArrowUp: -1 }, pages = { PageDown: 1, PageUp: -1, ' ': 1 };
let gliding = false, place = 0, target = 0, push = 0, since = 0;
const glide = (gap) => {
  if (!gliding) return;
  if (push && time - since > 0.16) target += push * 1100 * gap;
  target = clamp(target, 0, document.documentElement.scrollHeight - innerHeight);
  place += (target - place) * (1 - exp(-gap / 0.08));
  if (!push && abs(target - place) < 0.5) { place = target; gliding = false; }
  scrollTo({ top: place, behavior: 'instant' });
};
const release = () => { push = 0; };
addEventListener('keydown', (e) => {
  const page = pages[e.key], way = arrows[e.key] ?? page;
  if (!way) { gliding = false; push = 0; return; }
  if (calm || time < doors || e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || (e.shiftKey && e.key !== ' ')) return;
  if (pick('[popover]:popover-open') || (e.key === ' ' && e.target.closest('a, button'))) return;
  e.preventDefault();
  if (push && push === way) return;
  if (!gliding) place = target = scrollY;
  gliding = true;
  if (page) { target += (e.shiftKey ? -1 : 1) * page * innerHeight * 0.85; return; }
  push = way;
  since = time;
  target += way * 80;
});
addEventListener('keyup', (e) => { if (arrows[e.key] === push) release(); });
addEventListener('blur', release);
for (const kind of ['wheel', 'pointerdown', 'touchstart']) addEventListener(kind, () => { gliding = false; push = 0; }, { passive: true });

let last = 0, slow = 0, frames = 0, turnOf = 0, lean = false, redraw = false, nextHop = time + 1.5;
const loop = (now) => {
  const gap = min((now - last) / 1000, 0.05) || 0.016;
  if (time > doors + 3 && ++frames > 60) {
    slow = slow * 0.95 + (now - last) * 0.05;
    lean ||= slow > 19;
    if (slow > 30 && sharp > 1.5) { sharp = max(1.5, sharp - 0.25); slow = frames = 0; measure(); redraw = true; }
  }
  last = now;
  time += gap;
  const still = scrollY > 6;
  stride = lerp(stride, still ? 0 : 1, 1 - exp(-gap / 0.18));
  if (stride < 0.01) stride = 0;
  walk += gap * 6.4 * stride;
  flow += gap * 1.54 * start.unit * stride;
  if (start.on) {
    const slid = +(flow % beat).toFixed(1);
    if (slid !== shown) {
      strip.style.transform = `translateX(${-slid}px)`;
      moving.forEach((m) => m.setAttribute('stroke-dashoffset', slid + route.bend));
    }
    if (stride || slid !== shown) settled = false;
    else if (!settled) {
      paving.forEach(([m, phase]) => m.setAttribute('stroke-dashoffset', phase + slid));
      settled = true;
    }
    shown = slid;
  }
  glide(gap);
  follow(gap);
  const live = views.filter((v) => v.on);
  if (time > max(nextHop, doors + 2.6)) {
    const ready = live.flatMap((v) => v.name === 'walker' ? [[v, herd[v.el.dataset.n].name]] : (v.act.auto ?? []).map((name) => [v, name]));
    const [v, name] = ready[floor(Math.random() * ready.length)];
    v.hops[name] = time;
    nextHop = time + 1.6 + Math.random() * 1.6;
  }
  const busy = speed > 0.02 || stride > 0;
  const swift = lean || gap < 0.012;
  turnOf++;
  shoot(live.filter((v) => redraw || (!swift && (v === start || (v.name === 'walker' && busy))) || (turnOf + (v.name === 'walker')) % 2));
  redraw = false;
  requestAnimationFrame(loop);
};
const pose = () => { time = 5; stride = 0; at = goal(); follow(1); shoot(views.filter((v) => v.on)); };

const seen = new IntersectionObserver((list) => {
  for (const e of list) views.find((v) => v.el === e.target).on = e.isIntersecting;
  if (calm && route) pose();
}, { rootMargin: '60px' });
views.filter((v) => v.name !== 'walker').forEach((v) => seen.observe(v.el));

await document.fonts.ready;
new ResizeObserver(() => {
  const opening = !route;
  measure();
  lay();
  if (calm) return pose();
  if (!opening) return;
  at = goal();
  shoot([start]);
  requestAnimationFrame(loop);
  if (!back) setTimeout(() => { intro.classList.add('go'); doors = time + 0.15; }, max(0, 1700 - performance.now() + hello));
}).observe(main);

const settle = () => setTimeout(() => document.documentElement.classList.add('settled'), 300);
if (document.readyState === 'complete') settle();
else addEventListener('load', settle);
addEventListener('pagehide', () => {
  if (!route) return;
  const pictures = views.flatMap((v, i) => v.drawn && (v.on || v === start) ? [[i, v.el.toDataURL('image/webp', 0.85), v.el.style.cssText]] : []);
  const clear = movers.flatMap(({ el }, i) => el.classList.contains('clear') ? [i] : []);
  sessionStorage.setItem('scene', JSON.stringify({ wide: innerWidth, top: scrollY, path: trail.innerHTML, grove: grove.innerHTML, pictures, clear, time, walk, flow, trot }));
});
addEventListener('pointermove', (e) => { look.x = e.clientX / innerWidth * 2 - 1; look.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
main.addEventListener('click', (e) => {
  if (e.target.closest('a, button')) return;
  const poke = (v, name) => { if (time - (v.hops[name] ?? -9) > 0.7) v.hops[name] = time; };
  const box = main.getBoundingClientRect(), px = e.clientX - box.left, py = e.clientY - box.top;
  const lamb = walkers.findIndex((v, i) => hypot(herd[i].x - px, herd[i].y - route.unit * 0.6 - py) < route.unit * 0.85);
  if (lamb >= 0) return poke(walkers[lamb], herd[lamb].name);
  const v = views.find((o) => o.el === e.target && o.act.who);
  if (!v) return;
  shoot([v]);
  const r = v.el.getBoundingClientRect();
  const [near] = v.act.who.map((name) => {
    const c = cast[name];
    spotted.copy(c.holder.position).setY(c.tall < 1 ? 0.95 : 2.1).project(v.cam);
    return { name, far: hypot((spotted.x + 1) / 2 * r.width - (e.clientX - r.left), (1 - spotted.y) / 2 * r.height - (e.clientY - r.top)) };
  }).sort((a, b) => a.far - b.far);
  poke(v, near.name);
});
pick('.menu').addEventListener('click', (e) => { if (e.target.closest('a')) e.currentTarget.hidePopover(); });
