import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const at = (p) => new URL(p, import.meta.url).href;

const floorShadow = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d'), grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(60,20,30,.38)');
  grad.addColorStop(0.55, 'rgba(60,20,30,.12)');
  grad.addColorStop(1, 'rgba(60,20,30,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2;
  return floor;
};

export async function cakeScene() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  const cake = new THREE.Group();
  scene.add(cake, floorShadow());
  const draco = new DRACOLoader().setDecoderPath(at('./vendor/three/addons/libs/draco/gltf/'));
  const { scene: model } = await new GLTFLoader().setDRACOLoader(draco).loadAsync(at('./media/cake.glb'));
  model.scale.setScalar(1.45);
  model.traverse((o) => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ map: o.material.map }); });
  cake.add(model);
  const look = new THREE.Vector3(0, 1, 0);
  const aim = (height, distance) => {
    camera.position.set(0, height, distance);
    camera.lookAt(look);
  };
  const resize = (w, h) => {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  return { renderer, camera, cake, look, aim, resize, render: () => renderer.render(scene, camera) };
}

export const spinner = (el, cake, onTilt) => {
  let spin = 0, dragging = false, x0 = 0, y0 = 0;
  el.addEventListener('pointerdown', (x) => { dragging = true; x0 = x.clientX; y0 = x.clientY; spin = 0; });
  el.addEventListener('pointermove', (x) => {
    if (!dragging) return;
    const dx = x.clientX - x0, dy = x.clientY - y0;
    x0 = x.clientX;
    y0 = x.clientY;
    cake.rotation.y += dx * 0.012;
    spin = dx * 0.6;
    if (onTilt && x.pointerType === 'mouse') onTilt(dy);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => el.addEventListener(n, () => { dragging = false; }));
  return (dt, auto) => {
    if (dragging) return;
    cake.rotation.y += (auto + spin) * dt;
    spin *= 0.94;
  };
};
