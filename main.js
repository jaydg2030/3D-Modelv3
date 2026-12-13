import * as THREE from 'three';
import { initScene } from './scene.js';
import { buildGeology } from './geology.js';
import { initInterface } from './interface.js';
import { tickLocked, tickArrows, tickRupture, resetPlates } from './earthquake.js';
import { tickTsunami } from './tsunami.js';
import { buildSubduction } from './subduction.js';
import { TL } from './config.js';
import './style.css';

const app = document.querySelector('#app');
let view, g, sub;

const sim = {
  t: -1, // forces first frame application
  playing: false,
  speed: 12,
  wavesOn: true,
  subductionOn: true,
  slipBase: 1.0,
  onScrub: null,
  onPick: null,

  setT(t) {
    this.t = Math.min(TL.DUR, Math.max(0, t));
    this.onScrub?.(this.t);
  },
  setSpeed(s) { this.speed = s; },
  setView(v) { view.setView(v); },
  resetCamera() { view.resetCamera(); },
  setLayer(name, on) {
    if (name === 'waves') {
      this.wavesOn = on;
      if (!on) g.shell.visible = false;
      return;
    }
    const target = {
      water: g.water, slab: g.slab, ovp: g.ovp, wedge: g.wedge,
      asth: g.asth, fault: g.fault, labels: g.labelGroup,
    }[name];
    if (name === 'slab') g.oceanicCrust.visible = on;
    if (target) target.visible = on;
  },
  setSlipScenario(s) {
    this.slipBase = s === 'smaller' ? 0.25 : 1.0;
    this.applyFrame();
  },
  setSubduction(on) {
    this.subductionOn = on;
    sub.showSubduction(on);
    if (on && this.t < 2) this.setT(2); // ensure a frame renders the layer
  },
  applyFrame() {
    const t = this.t, slip = this.slipBase;
    tickArrows(g, t); // plate motion never stops, in any stage
    if (t < TL.LOCK_END) {
      resetPlates(g);
      tickLocked(g, t);
      return;
    }
    if (t < TL.RUPTURE_END) {
      resetPlates(g); // clears water and flooding when scrubbing backwards
      tickRupture(g, t, slip, this.wavesOn);
      return;
    }
    resetPlates(g);
    tickRupture(g, TL.RUPTURE_END, slip, false); // keep the fault ruptured after the quake
    g.hypocenter.visible = false;
    tickTsunami(g, t, slip, this.wavesOn);
  },
};

initInterface(app, sim); // builds the menus first, so it can't erase the 3D canvas
view = initScene(document.querySelector('#canvas-holder'));
g = buildGeology(view.scene);
sub = buildSubduction(view.scene);
sim.setT(0);
sim.applyFrame();

// ---- Click picking (distinguished from drag by movement threshold) ----
const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = null;

view.renderer.domElement.addEventListener('pointerdown', e => {
  downPos = [e.clientX, e.clientY];
});
view.renderer.domElement.addEventListener('pointerup', e => {
  if (!downPos) return;
  const dx = e.clientX - downPos[0];
  const dy = e.clientY - downPos[1];
  downPos = null;
  if (dx * dx + dy * dy > 25) return;
  const rect = view.renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  ray.setFromCamera(pointer, view.camera);
  const hits = ray.intersectObjects([
    g.slab, g.ovp, g.wedge, g.asth, g.fault, g.hypocenter,
    sub.volcano, sub.melt, ...g.labelGroup.children,
    ...sub.quakeDots.children,
  ], false);
  for (const h of hits) {
    if (h.object.userData.infoKey) { sim.onPick(h.object.userData.infoKey); break; }
  }
});

// ---- Animation loop ----
const clock = new THREE.Clock();
const playBtn = () => document.querySelector('#btn-play');

function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 0.1);

  if (sim.playing) {
    sim.setT(sim.t + dt * sim.speed);
    if (sim.t >= TL.DUR) {
      sim.playing = false;
      playBtn().textContent = 'Play';
    }
  }
  sim.applyFrame();
  sub.tick(clock.elapsedTime, sim.subductionOn);
  view.update();
}
frame();
