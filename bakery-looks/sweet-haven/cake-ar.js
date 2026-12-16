import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

window.THREE = THREE;
const at = (p) => new URL(p, import.meta.url).href;
const $ = (s) => document.querySelector(s);
const canvas = $('#camerafeed'), hint = $('[data-hint]'), start = $('[data-start]');
const say = (text) => { hint.textContent = text; hint.hidden = false; };
const PHONE_HEIGHT = 0.5;

const draco = new DRACOLoader().setDecoderPath(at('./vendor/three/addons/libs/draco/gltf/'));
const loading = new GLTFLoader().setDRACOLoader(draco).loadAsync(at('./media/cake.glb'));

const shadowTexture = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d'), grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(0,0,0,.45)');
  grad.addColorStop(0.6, 'rgba(0,0,0,.15)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
};

const fillScreen = () => {
  const video = { w: 0, h: 0 };
  const fit = () => {
    const ww = innerWidth * devicePixelRatio, wh = innerHeight * devicePixelRatio;
    const ph = Math.max(ww, wh), pw = Math.min(ww, wh), pa = ph / pw;
    const vh = Math.max(video.w, video.h), vw = Math.min(video.w, video.h);
    let ch = vh, cw = Math.round(vh / pa);
    if (cw > vw) { cw = vw; ch = Math.round(vw * pa); }
    if (cw > pw || ch > ph) { cw = pw; ch = ph; }
    if (ww > wh) [cw, ch] = [ch, cw];
    Object.assign(canvas.style, { width: '100%', height: '100%' });
    canvas.width = cw;
    canvas.height = ch;
  };
  const size = ({ videoWidth, videoHeight }) => { video.w = videoWidth; video.h = videoHeight; fit(); };
  return {
    name: 'sweet-haven-fill',
    onAttach: size,
    onVideoSizeChange: size,
    onCameraStatusChange: ({ status, video: v }) => { if (status === 'hasVideo') size(v); },
    onDeviceOrientationChange: fit,
    onCanvasSizeChange: fit,
  };
};

const cakeModule = (model) => {
  const cake = new THREE.Group(), ray = new THREE.Raycaster(), tap = new THREE.Vector2();
  const table = new THREE.Mesh(new THREE.PlaneGeometry(100, 100).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ visible: false }));
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3());
  model.scale.setScalar(0.3 / Math.max(size.x, size.z));
  model.position.y = -box.min.y * model.scale.y;
  model.traverse((o) => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ map: o.material.map }); });
  shadow.position.y = 0.002;
  cake.add(model, shadow);
  cake.visible = false;
  let x0 = 0, moved = 0;

  const place = (e) => {
    const { camera } = XR8.Threejs.xrScene();
    tap.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(tap, camera);
    const [hit] = ray.intersectObject(table);
    if (!hit) return;
    cake.position.set(hit.point.x, 0, hit.point.z);
    if (!cake.visible) cake.rotation.y = Math.atan2(camera.position.x - hit.point.x, camera.position.z - hit.point.z);
    cake.visible = true;
    say('Drag to turn the cake. Tap another spot to move it.');
  };

  return {
    name: 'sweet-haven-cake',
    onStart: () => {
      const { scene, camera } = XR8.Threejs.xrScene();
      scene.add(table, cake);
      camera.position.set(0, PHONE_HEIGHT, 0);
      XR8.XrController.updateCameraProjectionMatrix({ origin: camera.position, facing: camera.quaternion });
      canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
      canvas.addEventListener('pointerdown', (e) => { x0 = e.clientX; moved = 0; });
      canvas.addEventListener('pointermove', (e) => {
        if (!e.buttons && e.pointerType === 'mouse') return;
        const dx = e.clientX - x0;
        x0 = e.clientX;
        moved += Math.abs(dx);
        if (cake.visible) cake.rotation.y += dx * 0.012;
      });
      canvas.addEventListener('pointerup', (e) => { if (moved < 8) place(e); });
      say('Tap the spot on your table where you want the cake.');
    },
    onCameraStatusChange: ({ status }) => {
      if (status === 'requesting') say('Allow the camera so we can show the cake on your table.');
      if (status === 'failed') say('The camera is blocked. Allow camera access for this site in your browser settings, then try again.');
    },
    onException: () => say('Sorry, your phone couldn’t start the camera view.'),
  };
};

const go = async () => {
  $('[data-start-box]').hidden = true;
  say('Loading the cake…');
  const [{ scene: model }] = await Promise.all([loading, window.XR8 ? Promise.resolve() : new Promise((r) => addEventListener('xrloaded', r, { once: true }))]);
  XR8.addCameraPipelineModules([XR8.GlTextureRenderer.pipelineModule(), XR8.Threejs.pipelineModule(), XR8.XrController.pipelineModule(), fillScreen(), cakeModule(model)]);
  XR8.run({ canvas });
};

start.addEventListener('click', go);
