import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const stage = document.querySelector('[data-stage]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
stage.append(renderer.domElement);

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
const sun = new THREE.DirectionalLight(0xfff4ec, 1.4);
sun.position.set(3, 6, 4);
scene.add(sun);

const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
camera.position.set(0, 3, 7.6);
camera.lookAt(0, 1.05, 0);

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const mat = (color, roughness, extra = {}) => new THREE.MeshPhysicalMaterial({ color, roughness, ...extra });
const cream = mat(0xfff4ea, 0.6, { sheen: 0.5, sheenColor: 0xffffff });
const pink = mat(0xf59ab3, 0.5);
const berry = mat(0x8a2342, 0.16, { clearcoat: 1, clearcoatRoughness: 0.1 });
const cherry = mat(0xd0142f, 0.12, { clearcoat: 1, clearcoatRoughness: 0.05 });
const china = mat(0xffffff, 0.22, { clearcoat: 0.7 });
const stem = mat(0x5d7a2e, 0.6);

const cake = new THREE.Group();
scene.add(cake);
const add = (geo, material, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  cake.add(m);
  return m;
};

const PLATE = 0.7, R = 1.1, H = 1.15, TOP = PLATE + H;
add(new THREE.CylinderGeometry(0.72, 0.78, 0.08, 64), china, 0, 0.04);
add(new THREE.CylinderGeometry(0.13, 0.2, 0.56, 32), china, 0, 0.36);
add(new THREE.CylinderGeometry(1.56, 1.5, 0.08, 96), china, 0, PLATE - 0.04);
add(new THREE.TorusGeometry(1.54, 0.035, 12, 120), china, 0, PLATE).rotation.x = Math.PI / 2;

const edge = 0.09, body = [new THREE.Vector2(0, 0), new THREE.Vector2(R, 0), new THREE.Vector2(R, H - edge)];
for (let k = 1; k <= 8; k++) {
  const a = (k / 8) * (Math.PI / 2);
  body.push(new THREE.Vector2(R - edge + Math.cos(a) * edge, H - edge + Math.sin(a) * edge));
}
body.push(new THREE.Vector2(0, H));
add(new THREE.LatheGeometry(body, 128), cream, 0, PLATE);

add(new THREE.CylinderGeometry(R + 0.02, R + 0.02, 0.05, 128), berry, 0, TOP + 0.005);
const drips = [];
for (let i = 0; i < 26; i++) {
  const a = (i / 26) * Math.PI * 2 + rnd() * 0.12, len = 0.12 + rnd() * 0.42;
  drips.push(new THREE.CapsuleGeometry(0.055, len, 6, 12).translate(Math.cos(a) * (R + 0.012), TOP - len / 2 - 0.02, Math.sin(a) * (R + 0.012)));
}
add(mergeGeometries(drips), berry);

const ring = (count, radius, y, size, material) => {
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(size, 20, 14), material, count), m = new THREE.Matrix4();
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    m.compose(new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -a, 0.4)), new THREE.Vector3(1, 0.85, 1));
    mesh.setMatrixAt(i, m);
  }
  cake.add(mesh);
};
ring(16, R - 0.16, TOP + 0.1, 0.12, pink);
ring(40, R + 0.05, PLATE + 0.07, 0.085, cream);

[[0.05, 0.12, 1.7], [-0.25, -0.05, 2.2], [0.18, -0.24, 2.9]].forEach(([x, z, turn]) => {
  add(new THREE.SphereGeometry(0.16, 32, 24), cherry, x, TOP + 0.2, z);
  const lean = new THREE.Vector3(Math.cos(turn) * 0.28, 0, Math.sin(turn) * 0.28);
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, TOP + 0.33, z), new THREE.Vector3(x + lean.x * 0.2, TOP + 0.65, z + lean.z * 0.2), new THREE.Vector3(x + lean.x, TOP + 0.78, z + lean.z));
  add(new THREE.TubeGeometry(curve, 20, 0.014, 8), stem);
});

const COLORS = [0xffffff, 0xffd166, 0x8ecae6, 0xff8fab, 0x95d5b2].map((c) => new THREE.Color(c));
const sprinkleGeo = new THREE.CapsuleGeometry(0.02, 0.07, 4, 8), sprinkleMat = new THREE.MeshStandardMaterial({ roughness: 0.45 });
const topping = new THREE.InstancedMesh(sprinkleGeo, sprinkleMat, 70), m = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
for (let i = 0; i < 70; i++) {
  const a = rnd() * Math.PI * 2, d = 0.45 + rnd() * 0.42;
  m.compose(new THREE.Vector3(Math.cos(a) * d, TOP + 0.045, Math.sin(a) * d), q.setFromEuler(new THREE.Euler(Math.PI / 2, 0, rnd() * Math.PI)), one);
  topping.setMatrixAt(i, m);
  topping.setColorAt(i, COLORS[i % COLORS.length]);
}
cake.add(topping);

const FALL = reduce ? 0 : 36;
const falling = new THREE.InstancedMesh(sprinkleGeo, sprinkleMat, Math.max(FALL, 1));
falling.count = FALL;
const flakes = Array.from({ length: FALL }, (_, i) => {
  falling.setColorAt(i, COLORS[i % COLORS.length]);
  const a = rnd() * Math.PI * 2, d = 1.4 + rnd() * 1.3;
  return { x: Math.cos(a) * d, z: Math.sin(a) * d, y: rnd() * 4.2, speed: 0.25 + rnd() * 0.25, spin: new THREE.Euler(rnd() * 6, rnd() * 6, rnd() * 6), turn: 0.6 + rnd() };
});
scene.add(falling);

const shadow = document.createElement('canvas');
shadow.width = shadow.height = 128;
const g = shadow.getContext('2d'), grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
grad.addColorStop(0, 'rgba(90,30,45,.32)');
grad.addColorStop(1, 'rgba(90,30,45,0)');
g.fillStyle = grad;
g.fillRect(0, 0, 128, 128);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadow), transparent: true, depthWrite: false }));
floor.rotation.x = -Math.PI / 2;
floor.position.y = 0.002;
scene.add(floor);

let spin = 0, dragging = false, lastX = 0;
stage.addEventListener('pointerdown', (x) => { dragging = true; lastX = x.clientX; spin = 0; });
stage.addEventListener('pointermove', (x) => {
  if (!dragging) return;
  const dx = x.clientX - lastX;
  lastX = x.clientX;
  cake.rotation.y += dx * 0.012;
  spin = dx * 0.6;
});
['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => stage.addEventListener(n, () => { dragging = false; }));

const clock = new THREE.Clock();
const loop = () => {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!dragging) {
    cake.rotation.y += ((reduce ? 0 : 0.25) + spin) * dt;
    spin *= 0.94;
  }
  flakes.forEach((f, i) => {
    f.y -= f.speed * dt;
    if (f.y < 0.1) f.y = 4.2;
    f.spin.x += f.turn * dt;
    f.spin.y += f.turn * dt * 0.7;
    m.compose(new THREE.Vector3(f.x, f.y, f.z), q.setFromEuler(f.spin), one);
    falling.setMatrixAt(i, m);
  });
  falling.instanceMatrix.needsUpdate = true;
  renderer.render(scene, camera);
  stage.classList.add('is-live');
};

new ResizeObserver(() => {
  camera.aspect = stage.clientWidth / stage.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(stage.clientWidth, stage.clientHeight);
}).observe(stage);
new IntersectionObserver(([x]) => { clock.getDelta(); renderer.setAnimationLoop(x.isIntersecting ? loop : null); }).observe(stage);
