import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const stage = document.querySelector('[data-stage]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
stage.append(renderer.domElement);

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
const sun = new THREE.DirectionalLight(0xfff1e6, 0.9);
sun.position.set(3, 6, 4);
scene.add(sun);

const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
camera.position.set(0, 3.1, 7.6);
camera.lookAt(0, 1, 0);

const cake = new THREE.Group();
scene.add(cake);

const shadow = document.createElement('canvas');
shadow.width = shadow.height = 128;
const g = shadow.getContext('2d'), grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
grad.addColorStop(0, 'rgba(70,25,35,.34)');
grad.addColorStop(1, 'rgba(70,25,35,0)');
g.fillStyle = grad;
g.fillRect(0, 0, 128, 128);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadow), transparent: true, depthWrite: false }));
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

const draco = new DRACOLoader().setDecoderPath(new URL('./vendor/three/addons/libs/draco/gltf/', import.meta.url).href);
const { scene: model } = await new GLTFLoader().setDRACOLoader(draco).loadAsync(new URL('./media/cake.glb', import.meta.url).href);
model.scale.setScalar(1.45);
model.traverse((o) => { if (o.isMesh) o.material.roughness = 0.75; });
cake.add(model);
cake.rotation.y = 0.6;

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
    cake.rotation.y += ((reduce ? 0 : 0.22) + spin) * dt;
    spin *= 0.94;
  }
  renderer.render(scene, camera);
  stage.classList.add('is-live');
};

new ResizeObserver(() => {
  camera.aspect = stage.clientWidth / stage.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(stage.clientWidth, stage.clientHeight);
}).observe(stage);
new IntersectionObserver(([x]) => { clock.getDelta(); renderer.setAnimationLoop(x.isIntersecting ? loop : null); }).observe(stage);
