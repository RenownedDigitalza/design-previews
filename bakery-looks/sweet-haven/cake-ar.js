import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

window.THREE = THREE;
const at = (p) => new URL(p, import.meta.url).href;
const $ = (s) => document.querySelector(s);
const canvas = $('#camerafeed'), hint = $('[data-hint]'), start = $('[data-start]');
const say = (text) => { hint.textContent = text; hint.hidden = false; };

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

const fit = () => {
  canvas.width = Math.round(innerWidth * devicePixelRatio);
  canvas.height = Math.round(innerHeight * devicePixelRatio);
};

const cakeModule = (model) => {
  const cake = new THREE.Group(), ring = new THREE.Mesh(new THREE.RingGeometry(0.13, 0.15, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }));
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3());
  model.scale.setScalar(0.3 / Math.max(size.x, size.z));
  model.position.y = -box.min.y * model.scale.y;
  model.traverse((o) => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ map: o.material.map }); });
  shadow.position.y = 0.002;
  cake.add(model, shadow);
  cake.visible = false;
  ring.visible = false;
  let aim = null, x0 = 0, moved = 0;

  const place = () => {
    if (!aim) return;
    cake.position.copy(aim);
    cake.visible = true;
    say('Drag to turn the cake. Tap somewhere else to move it.');
  };

  return {
    name: 'sweet-haven-cake',
    onStart: () => {
      const { scene, camera } = XR8.Threejs.xrScene();
      scene.add(cake, ring);
      camera.position.set(0, 1.2, 0);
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
      canvas.addEventListener('pointerup', () => { if (moved < 8) place(); });
      say('Point your phone at the table and move it slowly from side to side.');
    },
    onUpdate: () => {
      const hits = XR8.XrController.hitTest(0.5, 0.5, ['FEATURE_POINT']);
      if (!hits.length) { ring.visible = false; return; }
      const { position } = hits[0];
      aim = new THREE.Vector3(position.x, position.y, position.z);
      ring.position.copy(aim);
      ring.visible = true;
      if (!cake.visible && hint.dataset.step !== 'aim') {
        hint.dataset.step = 'aim';
        say('Tap to put the cake where the ring is.');
      }
    },
    onCameraStatusChange: ({ status }) => {
      if (status === 'requesting') say('Allow the camera so we can show the cake on your table.');
      if (status === 'failed') say('The camera is blocked. Allow camera access for this site in your browser settings, then try again.');
    },
    onException: () => say('Sorry, your phone couldn’t start the camera view.'),
  };
};

const go = async () => {
  document.querySelector('[data-start-box]').hidden = true;
  say('Loading the cake…');
  const [{ scene: model }] = await Promise.all([loading, window.XR8 ? Promise.resolve() : new Promise((r) => addEventListener('xrloaded', r, { once: true }))]);
  fit();
  addEventListener('resize', fit);
  XR8.XrController.configure({ scale: 'absolute' });
  XR8.addCameraPipelineModules([XR8.GlTextureRenderer.pipelineModule(), XR8.Threejs.pipelineModule(), XR8.XrController.pipelineModule(), cakeModule(model)]);
  XR8.run({ canvas });
};

start.addEventListener('click', go);
