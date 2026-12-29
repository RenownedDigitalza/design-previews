import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const { sin, cos, abs, max, min, PI, sqrt, sign } = Math;
const clamp = THREE.MathUtils.clamp, smooth = THREE.MathUtils.smoothstep;
const stage = document.querySelector('.stage');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const matte = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 });
const glossy = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28 });
const SKIN = { deep: 0x7b4a30, brown: 0xa8693f, tan: 0xd99a6c, fair: 0xf6cdb0 };
const INK = 0x1c1a19, WHITE = 0xffffff, BLUSH = 0xf08f8f;

const place = (geo, colour, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) => {
  const g = geo.clone();
  g.deleteAttribute('uv');
  g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)));
  const c = new THREE.Color(colour), n = g.attributes.position.count, data = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(data, i * 3);
  return g.setAttribute('color', new THREE.BufferAttribute(data, 3));
};
const fine = new THREE.SphereGeometry(1, 40, 28), curl = new THREE.SphereGeometry(1, 14, 10), dot = new THREE.SphereGeometry(1, 20, 14);
const blob = (colour, ...at) => place(fine, colour, ...at);
const small = (colour, ...at) => place(dot, colour, ...at);
const limb = (colour, r, len, x = 0, y = 0, z = 0) => place(new THREE.CapsuleGeometry(r, len, 8, 20), colour, x, y - len / 2, z);
const arc = (colour, r, tube, sweep, ...at) => place(new THREE.TorusGeometry(r, tube, 10, 28, sweep), colour, ...at);
const turned = (colour, points) => place(new THREE.LatheGeometry(new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(36), 40), colour);
const rope = (colour, points, r, closed = false) => place(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed), 60, r, 12, closed), colour);
const cushion = (colour, w, h, d, ...at) => {
  const g = new THREE.SphereGeometry(1, 36, 28), p = g.attributes.position, bulge = (v) => sign(v) * abs(v) ** 0.42;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, bulge(p.getX(i)) * w, bulge(p.getY(i)) * h, bulge(p.getZ(i)) * d);
  g.computeVertexNormals();
  return place(g, colour, ...at);
};

const node = (parts, x = 0, y = 0, z = 0, skin = matte) => {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  if (parts.length) {
    const mesh = new THREE.Mesh(mergeGeometries(parts), skin);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
};
const join = (parent, ...children) => { parent.add(...children); return parent; };

const scatter = (count, visit) => {
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2, ring = sqrt(1 - y * y), a = i * PI * (3 - sqrt(5));
    visit(new THREE.Vector3(cos(a) * ring, y, sin(a) * ring), 0.86 + ((i * 37) % 10) / 34);
  }
};
const fleece = (colour, count, [cx, cy, cz], [rx, ry, rz], size, keep = () => true) => {
  const parts = [];
  scatter(count, (d, s) => { if (keep(d)) parts.push(place(curl, colour, cx + d.x * rx, cy + d.y * ry, cz + d.z * rz, size * s)); });
  return parts;
};

const eyeball = (x, y, z, side, s, lash) => {
  const eye = node([place(dot, WHITE, 0, 0, 0, 0.165 * s, 0.18 * s, 0.07 * s)], x, y, z, glossy);
  const pupil = node([
    place(dot, INK, 0, 0, 0.045 * s, 0.112 * s, 0.122 * s, 0.045 * s),
    place(dot, WHITE, 0.04 * s, 0.05 * s, 0.085 * s, 0.038 * s, 0.038 * s, 0.016 * s),
    place(dot, WHITE, -0.035 * s, -0.045 * s, 0.085 * s, 0.018 * s, 0.018 * s, 0.01 * s)], 0, 0, 0, glossy);
  eye.rotation.y = side * 0.32;
  if (lash) eye.add(node([arc(INK, 0.2, 0.024, PI * 0.72, 0, 0.015, 0.03, 1, 1, 1, 0, 0, side > 0 ? PI * 0.06 : PI * 0.22)]));
  return { eye: join(eye, pupil), pupil };
};

const makeLamb = (wool, bow) => {
  const face = 0xfae3d6, skin = 0xe9c4ad, hoof = 0xcfa188, nose = 0xb98b80;
  const root = new THREE.Group(), trunk = new THREE.Group();
  const body = node([blob(wool, 0, 1.2, -0.1, 0.98, 0.84, 1.14), ...fleece(wool, 84, [0, 1.2, -0.1], [0.96, 0.8, 1.12], 0.33)]);
  const tail = node([blob(wool, 0, 0, -0.12, 0.2, 0.2, 0.24), ...fleece(wool, 12, [0, 0, -0.14], [0.17, 0.17, 0.2], 0.1)], 0, 1.45, -1.28);
  const legs = [[-0.46, 0.52, 0], [0.46, 0.52, PI], [-0.46, -0.62, PI], [0.46, -0.62, 0]].map(([x, z, phase]) =>
    ({ joint: node([limb(skin, 0.175, 0.5, 0, -0.02, 0), place(new THREE.CapsuleGeometry(0.17, 0.05, 8, 20), hoof, 0, -0.62, 0, 1.08)], x, 0.82, z), phase }));
  const F = { y: 0.42, z: 0.3, rx: 0.6, ry: 0.56, rz: 0.52 };
  const on = (x, y) => F.z + F.rz * sqrt(max(0, 1 - (x / F.rx) ** 2 - ((y - F.y) / F.ry) ** 2));
  const parts = [blob(wool, 0, 0.5, 0.05, 0.68), ...fleece(wool, 64, [0, 0.5, 0.05], [0.66, 0.66, 0.66], 0.24, (d) => !(d.z > 0.42 && d.y < 0.5)),
    blob(face, 0, F.y, F.z, F.rx, F.ry, F.rz),
    small(nose, 0, F.y - 0.09, on(0, F.y - 0.09) + 0.005, 0.07, 0.045, 0.04)];
  const eyes = [], ears = [];
  for (const side of [-1, 1]) {
    parts.push(small(BLUSH, side * 0.37, F.y - 0.12, on(0.37, F.y - 0.12) - 0.02, 0.085, 0.07, 0.03, 0, side * 0.6),
      arc(nose, 0.06, 0.015, PI, side * 0.06, F.y - 0.17, on(0.06, F.y - 0.17) + 0.005, 1, 1, 1, 0, 0, PI),
      place(new THREE.ConeGeometry(0.15, 0.26, 24), bow, side * 0.15, -0.2, 0.74, 1, 1, 0.55, 0, 0, side * PI / 2));
    eyes.push(eyeball(side * 0.24, F.y + 0.1, on(0.24, F.y + 0.1) - 0.03, side, 1, true));
    ears.push({ side, joint: node([blob(face, side * 0.2, 0, 0, 0.3, 0.13, 0.11), small(BLUSH, side * 0.22, -0.005, 0.07, 0.2, 0.075, 0.05)], side * 0.66, 0.5, 0.12) });
  }
  parts.push(small(bow, 0, -0.2, 0.76, 0.075, 0.085, 0.07));
  const head = join(node(parts, 0, 1.62, 0.78), ...eyes.map((e) => e.eye), ...ears.map((e) => e.joint));
  root.add(join(trunk, body, tail, head), ...legs.map((l) => l.joint));
  root.scale.setScalar(0.56);
  return { root, eyes, tall: 0.56, pose(p, t) {
    for (const { joint, phase } of legs) {
      joint.rotation.x = cos(p + phase) * 0.55;
      joint.position.y = 0.82 + max(0, sin(p + phase)) * 0.14;
    }
    trunk.position.y = abs(sin(p)) * 0.13;
    trunk.rotation.z = cos(p) * 0.045;
    body.scale.set(1 - sin(p * 2 + 0.6) * 0.018, 1 + sin(p * 2 + 0.6) * 0.035, 1 - sin(p * 2 + 0.6) * 0.018);
    head.rotation.x = sin(p * 2 - 0.9) * 0.06;
    head.rotation.z = sin(p - 0.5) * 0.07;
    head.position.y = 1.62 + sin(p * 2 - 0.9) * 0.035;
    tail.rotation.y = sin(t * 11) * 0.5;
    for (const { joint, side } of ears) joint.rotation.z = side * (-0.25 + sin(p * 2 - 1.7) * 0.2);
  }, head };
};

const HEAD = { x: 0.82, y: 0.8, z: 0.77 };
const onHead = (x, y) => HEAD.z * sqrt(max(0, 1 - (x / HEAD.x) ** 2 - (y / HEAD.y) ** 2));
const hairCap = (colour, reach) => {
  const g = new THREE.SphereGeometry(1, 96, 72).rotateY(-PI / 2), p = g.attributes.position, d = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    d.fromBufferAttribute(p, i);
    const r = 0.9 + 0.2 * smooth(reach(d), -0.05, 0.09);
    p.setXYZ(i, d.x * HEAD.x * r, d.y * HEAD.y * r, d.z * HEAD.z * r);
  }
  g.computeVertexNormals();
  return place(g, colour);
};
const nape = (d, line) => d.y - THREE.MathUtils.lerp(-0.6, line, smooth(d.z, -0.3, 0.16));

const looks = {
  puffs: {
    skin: SKIN.deep, hair: 0x2a1a15, sleeve: 0xf2789f, shorts: null, sock: WHITE, shoe: WHITE, open: true,
    outfit: () => [turned(0xf2789f, [[0.66, 0.72], [0.64, 0.78], [0.5, 1.05], [0.38, 1.4], [0.35, 1.62], [0.2, 1.76], [0, 1.78]]),
      place(new THREE.TorusGeometry(0.645, 0.035, 10, 48), WHITE, 0, 0.76, 0, 1, 1, 1, PI / 2),
      blob(WHITE, -0.15, 1.66, 0.22, 0.17, 0.075, 0.13, 0.5, -0.3, 0.35), blob(WHITE, 0.15, 1.66, 0.22, 0.17, 0.075, 0.13, 0.5, 0.3, -0.35),
      small(WHITE, 0, 1.42, 0.385, 0.035), small(WHITE, 0, 1.24, 0.44, 0.035)],
    crown: (h) => [hairCap(h, (d) => nape(d, 0.42 + d.x * d.x * -0.75 - 0.1 * Math.exp(-((d.x / 0.1) ** 2)) * -1)),
      ...[-1, 1].flatMap((s) => [blob(h, s * 0.78, 0.68, -0.12, 0.33), ...fleece(h, 46, [s * 0.78, 0.68, -0.12], [0.31, 0.31, 0.31], 0.11),
        place(new THREE.TorusGeometry(0.13, 0.065, 12, 28), 0xf2789f, s * 0.6, 0.52, -0.09, 1, 1, 1, PI / 2.3, s * 0.75, 0)])],
  },
  pack: {
    skin: SKIN.brown, hair: 0x241814, sleeve: 0x35b1c2, shorts: 0x24366a, sock: WHITE, shoe: 0xf2789f, open: false,
    outfit: () => [turned(0x35b1c2, [[0, 0.8], [0.4, 0.82], [0.46, 1], [0.42, 1.3], [0.37, 1.6], [0.2, 1.76], [0, 1.78]]),
      place(new THREE.CylinderGeometry(0.432, 0.45, 0.14, 40, 1, true), WHITE, 0, 1.22, 0, 1.035, 1, 1.035),
      blob(0x24366a, 0, 0.86, 0, 0.44, 0.24, 0.42),
      cushion(0xf2789f, 0.4, 0.44, 0.2, 0, 1.3, -0.56), cushion(0xffffff, 0.27, 0.17, 0.08, 0, 1.14, -0.76),
      ...[-1, 1].map((s) => rope(0xf2789f, [[s * 0.24, 1.66, -0.32], [s * 0.26, 1.77, -0.02], [s * 0.26, 1.6, 0.31], [s * 0.3, 1.25, 0.37], [s * 0.38, 1, 0.12], [s * 0.34, 0.98, -0.36]], 0.05))],
    crown: (h) => [hairCap(h, (d) => nape(d, 0.5 - d.x * d.x * 0.55)), ...fleece(h, 230, [0, 0, 0], [0.86, 0.82, 0.8], 0.1, (d) => nape(d, 0.56 - d.x * d.x * 0.55) > 0)],
  },
  pony: {
    skin: SKIN.fair, hair: 0xb4592c, sleeve: WHITE, shorts: null, sock: 0xf2789f, shoe: 0x24366a, open: true,
    outfit: () => [turned(WHITE, [[0.3, 1.1], [0.39, 1.3], [0.36, 1.6], [0.2, 1.76], [0, 1.78]]),
      turned(0x9474cc, [[0.64, 0.74], [0.62, 0.8], [0.52, 1], [0.43, 1.26], [0.41, 1.3], [0.36, 1.31]]),
      cushion(0x9474cc, 0.24, 0.17, 0.07, 0, 1.42, 0.37, 1, 1, 1, -0.1),
      ...[-1, 1].flatMap((s) => [rope(0x9474cc, [[s * 0.2, 1.5, 0.4], [s * 0.23, 1.7, 0.24], [s * 0.23, 1.77, 0], [s * 0.2, 1.6, -0.34], [s * 0.18, 1.28, -0.42]], 0.045), small(0xffd84d, s * 0.19, 1.52, 0.44, 0.04)])],
    crown: (h) => [hairCap(h, (d) => nape(d, 0.28 + (d.x + 0.35) ** 2 * -0.28 + smooth(d.x, -0.35, 0.35) * 0.2 - max(0, abs(d.x) - 0.62) * 1.1)),
      place(new THREE.TorusGeometry(0.15, 0.075, 12, 28), 0xf2789f, 0, 0.42, -0.84, 1, 1, 1, 0.45)],
    tail: (h) => [blob(h, 0, 0.02, -0.14, 0.2, 0.2, 0.2), blob(h, 0, -0.14, -0.3, 0.25, 0.3, 0.22, 0.5), blob(h, 0, -0.42, -0.4, 0.23, 0.32, 0.2, 0.15), blob(h, 0, -0.72, -0.4, 0.15, 0.27, 0.13, -0.2)],
  },
  bottle: {
    skin: SKIN.tan, hair: 0x1f1a1c, sleeve: 0x58ab5e, shorts: 0x24366a, sock: WHITE, shoe: WHITE, open: false,
    outfit: () => [turned(0x58ab5e, [[0, 0.8], [0.4, 0.82], [0.47, 1], [0.43, 1.3], [0.37, 1.6], [0.2, 1.76], [0, 1.78]]),
      blob(0x24366a, 0, 0.86, 0, 0.44, 0.24, 0.42),
      place(new THREE.TorusGeometry(0.21, 0.05, 12, 32), WHITE, 0, 1.74, 0.02, 1, 1, 1, PI / 2),
      blob(WHITE, 0, 1.3, 0.4, 0.17, 0.17, 0.06, -0.08), ...[-1, 1].map((s) => small(0xfae3d6, s * 0.15, 1.36, 0.4, 0.08, 0.04, 0.03)), blob(0xfae3d6, 0, 1.28, 0.44, 0.1, 0.105, 0.05), ...[-1, 1].map((s) => small(INK, s * 0.042, 1.3, 0.487, 0.016))],
    crown: (h) => [hairCap(h, (d) => nape(d, 0.4 - d.x * d.x * 0.5)),
      ...[[-0.44, 0.42, 0.55, 0.75], [-0.2, 0.5, 0.63, 0.55], [0.06, 0.52, 0.66, 0.35], [0.31, 0.48, 0.61, 0.1], [0.52, 0.4, 0.5, -0.2]].map(([x, y, z, tilt]) => blob(h, x, y, z, 0.15, 0.3, 0.12, -0.5, x * 0.8, tilt)),
      blob(h, -0.08, 0.87, -0.12, 0.09, 0.17, 0.09, -0.5, 0, 0.5), blob(h, 0.08, 0.87, -0.12, 0.08, 0.15, 0.08, -0.4, 0, -0.5)],
  },
};

const makeKid = (name) => {
  const k = looks[name], root = new THREE.Group(), trunk = new THREE.Group(), dark = new THREE.Color(k.skin).multiplyScalar(0.8).getHex();
  const torso = node([...k.outfit(), limb(k.skin, 0.13, 0.12, 0, 1.86, 0)]);
  const legs = [-1, 1].map((s) => {
    const shin = node([limb(k.skin, 0.125, 0.3), limb(k.sock, 0.135, 0.06, 0, -0.27), blob(k.shoe, 0, -0.42, 0.08, 0.175, 0.135, 0.275), blob(0xe8e4da, 0, -0.5, 0.08, 0.18, 0.05, 0.285)], 0, -0.4, 0);
    const thigh = node(k.shorts ? [limb(k.shorts, 0.2, 0.22, 0, 0.02), limb(k.skin, 0.13, 0.36)] : [limb(k.skin, 0.135, 0.38)], s * 0.2, 0.95, 0);
    return { thigh: join(thigh, shin), shin, phase: s > 0 ? 0 : PI };
  });
  const arms = [-1, 1].map((s) => {
    const fore = node([limb(k.skin, 0.1, 0.24), blob(k.skin, 0, -0.32, 0, 0.13, 0.135, 0.12), small(k.skin, s * -0.1, -0.29, 0.05, 0.05, 0.075, 0.05)], 0, -0.32, 0);
    const upper = node([limb(k.sleeve, 0.145, 0.14, 0, 0.02), limb(k.skin, 0.105, 0.3)], s * 0.42, 1.56, 0);
    upper.rotation.z = s * 0.24;
    return { upper: join(upper, fore), fore, side: s };
  });
  const face = [place(fine, k.skin, 0, 0, 0, HEAD.x, HEAD.y, HEAD.z),
    small(dark, 0, -0.13, onHead(0, -0.13) + 0.02, 0.07, 0.055, 0.06)];
  const eyes = [];
  for (const s of [-1, 1]) {
    face.push(blob(k.skin, s * 0.83, -0.08, -0.02, 0.13, 0.17, 0.1), small(dark, s * 0.87, -0.08, 0.05, 0.065, 0.1, 0.04),
      small(BLUSH, s * 0.47, -0.25, onHead(0.47, -0.25) - 0.005, 0.12, 0.085, 0.035, 0, s * 0.62),
      arc(k.hair, 0.17, 0.026, PI * 0.5, s * 0.29, 0.13, onHead(0.29, 0.2) - 0.01, 1, 1, 1, -0.2, s * 0.36, PI * 0.25));
    eyes.push(eyeball(s * 0.29, 0, onHead(0.29, 0) - 0.03, s, 1.08, false));
  }
  if (k.open) face.push(place(new THREE.SphereGeometry(1, 28, 16, 0, PI * 2, PI / 2, PI / 2), 0x7c2330, 0, -0.26, onHead(0, -0.33) - 0.01, 0.17, 0.18, 0.07), small(0xf08a8a, 0, -0.39, onHead(0, -0.38) + 0.005, 0.095, 0.05, 0.045));
  else face.push(arc(0x7c2330, 0.19, 0.028, PI * 0.72, 0, -0.2, onHead(0, -0.34) + 0.012, 1, 1, 1, 0.3, 0, PI * 1.14));
  const head = join(node(face, 0, 2.5, 0), node(k.crown(k.hair)), ...eyes.map((e) => e.eye));
  const swing = k.tail && node(k.tail(k.hair), 0, 0.42, -0.86);
  if (swing) head.add(swing);
  root.add(join(trunk, torso, head, ...arms.map((a) => a.upper)), ...legs.map((l) => l.thigh));
  const staff = name === 'pony' && node([rope(0x9a6238, [[0, 0, 0], [0, 1, 0], [0, 2.35, 0], [0.03, 2.75, 0], [0.24, 2.95, 0], [0.46, 2.78, 0], [0.45, 2.55, 0]], 0.055)], 0.94, 0, 0.42);
  if (staff) root.add(staff);
  if (name === 'bottle') arms[1].fore.add(node([place(new THREE.CapsuleGeometry(0.15, 0.3, 8, 24), 0xfffdf6, 0, -0.42, 0.2, 1, 1, 1, 1.2), place(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 24), 0xf2789f, 0, -0.34, 0.45, 1, 1, 1, 1.2), small(0xf6c9a4, 0, -0.31, 0.54, 0.07, 0.07, 0.1)]));
  return { root, eyes, head, tall: 1, pose(p, t) {
    for (const { thigh, shin, phase } of legs) {
      thigh.rotation.x = cos(p + phase) * 0.62 - 0.08;
      shin.rotation.x = 0.12 + max(0, sin(p + phase)) * 1.05;
    }
    const lift = abs(sin(p)) * 0.13, squash = sin(p * 2 - 1.2);
    for (const l of legs) l.thigh.position.y = 0.95 + lift * 0.75;
    trunk.position.y = lift;
    trunk.rotation.set(0.06, cos(p) * 0.13, sin(p + 0.4) * 0.03);
    torso.scale.set(1 - squash * 0.015, 1 + squash * 0.022, 1 - squash * 0.015);
    head.position.y = 2.5 + sin(p * 2 - 2) * 0.03;
    head.rotation.x = sin(p * 2 - 2) * 0.04 - 0.04;
    head.rotation.z = sin(p - 0.6) * 0.06;
    for (const { upper, fore, side } of arms) {
      upper.rotation.x = cos(p + (side > 0 ? PI : 0)) * 0.6;
      fore.rotation.x = -0.45 - max(0, -upper.rotation.x) * 0.6;
    }
    if (swing) swing.rotation.set(sin(p * 2 - 2.4) * 0.22, 0, sin(p - 1.2) * 0.4);
    if (name === 'puffs') { arms[0].upper.rotation.set(-0.35, 0, -2.45); arms[0].fore.rotation.set(0, 0, 0.1 + sin(t * 9) * 0.42); }
    if (name === 'pony') { arms[1].upper.rotation.set(-0.85, 0, 0.55); arms[1].fore.rotation.set(-0.7, 0, 0); staff.position.y = max(0, sin(p)) * 0.16; staff.rotation.x = cos(p) * 0.05; }
    if (name === 'bottle') { arms[1].upper.rotation.set(-0.75 + sin(p * 2) * 0.05, 0, 0.12); arms[1].fore.rotation.set(-0.75, 0, 0); }
  } };
};

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
let sharp = min(devicePixelRatio, 2);
stage.append(renderer.domElement);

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
scene.add(sun);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 40).rotateX(-PI / 2), new THREE.ShadowMaterial({ color: 0x9a5d00, opacity: 0.3 }));
ground.receiveShadow = true;
scene.add(ground);

const cast = [
  { ...makeKid('bottle'), x: -2.75, z: -0.7, beat: 1 },
  { ...makeKid('puffs'), x: -0.95, z: -0.9, beat: 1.04 },
  { ...makeKid('pack'), x: 0.85, z: -0.8, beat: 0.97 },
  { ...makeKid('pony'), x: 2.5, z: -0.7, beat: 1.02 },
  { ...makeLamb(0xf6ec8c, 0xf2789f), x: -1.95, z: 1.15, beat: 1.3 },
  { ...makeLamb(0xf8c8d4, 0x1f9d99), x: -0.1, z: 1.35, beat: 1.36 },
  { ...makeLamb(0xc5e2ee, 0xf2789f), x: 1.75, z: 1.15, beat: 1.27 },
].map((c, i) => ({ ...c, phase: i * 1.7, hop: -9 }));
cast.forEach((c) => { c.holder = join(new THREE.Group(), c.root); scene.add(c.holder); });

const WAVE = 3.2;
const cut = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), thread = matte.clone();
thread.clippingPlanes = [cut];
renderer.localClippingEnabled = true;
const strand = node([rope(0xf2789f, Array.from({ length: 81 }, (_, i) => [-16 + i * 0.4, 0.05, sin((i * 0.4 / WAVE) * PI * 2) * 0.16]), 0.05)], 0, 0, 1.95, thread);
const yarn = node([blob(0xf2789f, 0, 0, 0, 0.36), ...[[0, 0], [0.5, 0.3], [1.1, 0.9], [1.6, 0.2], [2.2, 1.3], [2.7, 0.6]].flatMap(([a, b]) => [-0.1, 0, 0.1].map((o) => place(new THREE.TorusGeometry(sqrt(0.1369 - o * o), 0.03, 8, 40), 0xe65f8b, sin(a) * cos(b) * o, sin(b) * o, cos(a) * cos(b) * o, 1, 1, 1, -b, a, 0)))], 0, 0.38, 1.95);
scene.add(strand, yarn);
const LAP = 20;
const daisies = Array.from({ length: 11 }, (_, i) => {
  const petals = Array.from({ length: 6 }, (_, j) => small(i % 2 ? 0xf9a9c0 : WHITE, cos(j * PI / 3) * 0.12, 0.34 + sin(j * PI / 3) * 0.12, 0, 0.075, 0.075, 0.03));
  const d = node([...petals, small(i % 2 ? WHITE : 0xf2789f, 0, 0.34, 0.03, 0.06, 0.06, 0.035), limb(0x4f9d55, 0.022, 0.28, 0, 0.3, -0.03), small(0x4f9d55, 0.07, 0.1, 0, 0.08, 0.03, 0.04, 0, 0, 0.5)], 0, 0, [-2.6, -3.6, -2.1, -3][i % 4]);
  d.home = i * LAP / 11;
  scene.add(d);
  return d;
});

const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 100);
let spread = 1;
const fit = () => {
  const w = stage.clientWidth, h = stage.clientHeight, aspect = w / h, half = Math.tan(THREE.MathUtils.degToRad(11));
  renderer.setPixelRatio(sharp);
  renderer.setSize(w, h, false);
  spread = clamp(aspect / 1.7, 1, 1.5);
  const far = max(2.35 / half, 3.75 / (half * aspect));
  camera.aspect = aspect;
  camera.position.set(0.12, 1.75 + far * 0.13, far);
  camera.lookAt(0.12, 1.75, 0);
  camera.updateProjectionMatrix();
};

const jump = (u) => {
  if (u <= 0 || u >= 1) return [0, 0];
  if (u < 0.2) return [0, -0.2 * sin((u / 0.2) * PI / 2)];
  if (u < 0.62) { const a = (u - 0.2) / 0.42; return [sin(a * PI), 0.16 * cos(a * PI * 0.9) * (1 - a * 0.4)]; }
  const b = (u - 0.62) / 0.38;
  return [0, -0.2 * cos(b * PI * 2.5) * (1 - b) ** 2];
};

const look = { x: 0, y: 0 };
let last = 0, time = 0, walk = 0, nextHop = 3.2, slow = 0, frames = 0;
const draw = (now) => {
  const gap = min((now - last) / 1000 || 0, 0.05);
  if (++frames > 20 && !calm) {
    slow = slow * 0.95 + (now - last) * 0.05;
    if (slow > 26 && sharp > 1) { sharp = max(1, sharp - 0.4); slow = 0; frames = 0; fit(); }
  }
  last = now;
  time += gap;
  walk += gap * 6.4;
  if (time > nextHop) { cast[Math.floor(Math.random() * cast.length)].hop = time; nextHop = time + 1.6 + Math.random() * 1.6; }
  cast.forEach((c, i) => {
    const p = walk * c.beat + c.phase, [lift, press] = jump((time - c.hop) / 0.95);
    c.pose(p, time);
    const arrive = calm ? 0 : (1 - clamp((time - 0.15 * (6 - i)) / 1.7, 0, 1)) ** 3 * -11;
    c.holder.position.set(c.x * spread + arrive, lift * 0.85 * (c.tall < 1 ? 1.15 : 0.75), c.z);
    c.holder.scale.set(1 - press * 0.55, 1 + press, 1 - press * 0.55);
    c.holder.rotation.y = 0.6 - c.x * 0.085;
    c.head.rotation.y = -0.34 + look.x * 0.22 + sin(time * 0.6 + i) * 0.1;
    const wink = (time + i * 0.83) % 3.9, lid = wink < 0.16 ? abs(wink - 0.08) / 0.08 : 1;
    for (const { eye, pupil } of c.eyes) {
      eye.scale.y = 0.1 + lid * 0.9;
      pupil.position.set(-0.012 + look.x * 0.02, look.y * -0.02, 0);
    }
  });
  const run = walk * 0.24;
  strand.position.x = -(run % WAVE) - 6;
  cut.constant = 2.8 * spread;
  yarn.position.set(2.8 * spread, 0.38 + abs(sin(walk * 0.7)) * 0.05, 1.95);
  yarn.rotation.z = -run / 0.38;
  for (const d of daisies) d.position.x = ((d.home - run) % LAP + LAP) % LAP - LAP / 2;
  renderer.render(scene, camera);
};

fit();
new ResizeObserver(() => { fit(); if (calm) draw(0); }).observe(stage);
if (calm) draw(0);
else {
  new IntersectionObserver(([e]) => { last = performance.now(); renderer.setAnimationLoop(e.isIntersecting ? draw : null); }).observe(stage);
  addEventListener('pointermove', (e) => { look.x = e.clientX / innerWidth * 2 - 1; look.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  const spot = new THREE.Vector3();
  stage.addEventListener('click', (e) => {
    const box = stage.getBoundingClientRect();
    const near = cast.map((c) => {
      spot.set(c.holder.position.x, c.tall < 1 ? 0.95 : 2.1, c.z).project(camera);
      return { c, far: Math.hypot((spot.x + 1) / 2 * box.width - (e.clientX - box.left), (1 - spot.y) / 2 * box.height - (e.clientY - box.top)) };
    }).sort((a, b) => a.far - b.far)[0];
    if (near.far < box.height * 0.35 && time - near.c.hop > 0.7) near.c.hop = time;
  });
}
