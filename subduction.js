import * as THREE from 'three';
import { COL, SLAB_TOP_PTS, Z_HALF } from './config.js';
import { interpY } from './interp.js';

// General subduction-process layer: slab dehydration, mantle wedge melting,
// magma rising, and the volcanic arc. All visuals are illustrative.

// Depth of the slab top at horizontal position x (from SLAB_TOP_PTS).
function slabDepthAt(x) { return interpY(SLAB_TOP_PTS, x); }

export function buildSubduction(scene) {
  const s = {};

  const arcX = -27; // volcanic arc position (illustrative)
  s.arcX = arcX;

  // ---- Dehydration: small droplets rising off the deep slab ----
  s.droplets = [];
  const dropGeo = new THREE.SphereGeometry(0.28, 8, 8);
  const dropMat = new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.85 });
  for (let i = 0; i < 26; i++) {
    const x0 = -14 - Math.random() * 16; // where the slab is 20-60 km deep
    const d = slabDepthAt(x0);
    if (d > -14) { continue; } // only past ~15 km depth
    const mesh = new THREE.Mesh(dropGeo, dropMat);
    mesh.userData = {
      x0, y0: d + 0.4,
      phase: Math.random(), speed: 0.05 + Math.random() * 0.06,
      riseH: Math.min(Math.abs(d) - 2, 9),
    };
    mesh.visible = false;
    scene.add(mesh);
    s.droplets.push(mesh);
  }

  // ---- Molten blob (diapir) in the wedge above the dehydrating slab ----
  s.melt = new THREE.Mesh(
    new THREE.SphereGeometry(1.6, 24, 20),
    new THREE.MeshStandardMaterial({
      color: 0xff6a2a, emissive: 0xd33d0a, emissiveIntensity: 0.9,
      roughness: 0.35, transparent: true, opacity: 0.95,
    }));
  s.melt.position.set(-19, -12.5, 0);
  s.melt.visible = false;
  s.melt.userData.infoKey = 'melt';
  scene.add(s.melt);

  // ---- Magma conduit from the wedge up to the arc volcano ----
  const conGeo = new THREE.CylinderGeometry(0.55, 1.1, 11, 12, 1, false);
  s.conduit = new THREE.Mesh(conGeo, new THREE.MeshStandardMaterial({
    color: 0xff7a30, emissive: 0xc23808, emissiveIntensity: 0.8,
    roughness: 0.4, transparent: true, opacity: 0.9,
  }));
  s.conduit.position.set(arcX, 1.6 + 11 / 2 - 0.4, 0);
  s.conduit.visible = false;
  scene.add(s.conduit);

  // ---- Volcanic arc cone ----
  const cone = new THREE.ConeGeometry(3.2, 5.5, 28);
  s.volcano = new THREE.Mesh(cone, new THREE.MeshStandardMaterial({
    color: 0x8a5a3c, roughness: 0.9, flatShading: true,
  }));
  s.volcano.position.set(arcX, 1.6 + 5.5 / 2, 0);
  s.volcano.visible = false;
  s.volcano.userData.infoKey = 'volcano';
  scene.add(s.volcano);

  // Crater glow
  s.craterGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 14, 10),
    new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0 }));
  s.craterGlow.position.set(arcX, 1.6 + 5.5 - 0.3, 0);
  scene.add(s.craterGlow);

  // ---- Earthquake depth-distribution dots along the slab (Wadati-Benioff) ----
  s.quakeDots = new THREE.Group();
  const dotGeo = new THREE.SphereGeometry(0.22, 8, 8);
  const colors = { shallow: 0xffd24a, mid: 0xff8a3c, deep: 0xff5030 };
  const mats = Object.fromEntries(Object.entries(colors).map(
    ([k, c]) => [k, new THREE.MeshBasicMaterial({ color: c })]));
  for (let i = 0; i < 90; i++) {
    // pick a random point along the subducted slab (x from 2 to -34)
    const x = 2 - Math.random() * 36;
    const d = slabDepthAt(x);
    if (d > -6 || x > 0) continue;
    const depthKm = -d * 2.4; // illustrative km scale for labeling
    const band = depthKm < 70 ? 'shallow' : depthKm < 300 ? 'mid' : 'deep';
    const dot = new THREE.Mesh(dotGeo, mats[band]);
    // jitter around the slab surface (within the slab and slightly below)
    const jitter = (Math.random() - 0.3) * 2.2;
    dot.position.set(x + jitter * 0.4, d - Math.abs(jitter), (Math.random() - 0.5) * Z_HALF * 1.6);
    dot.userData = { infoKey: 'wb', depthKm: Math.round(depthKm) };
    s.quakeDots.add(dot);
  }
  s.quakeDots.visible = false;
  scene.add(s.quakeDots);

  s.showSubduction = (on, t = 0) => {
    s.quakeDots.visible = on;
    s.volcano.visible = on;
    s.conduit.visible = on;
    s.melt.visible = on;
    s.droplets.forEach(d => (d.visible = on));
    if (!on) { s.craterGlow.material.opacity = 0; s.droplets.forEach(d => (d.visible = false)); }
  };

  // per-frame animation; t in seconds
  s.tick = (t, active) => {
    if (!active) return;
    s.droplets.forEach(d => {
      const u = d.userData;
      const cyc = (t * u.speed + u.phase) % 1;
      d.position.set(u.x0 + cyc * 2.2, u.y0 + cyc * u.riseH, 0);
      d.material.opacity = 0.9 * (1 - cyc);
    });
    const pulse = 1 + 0.12 * Math.sin(t * 2.2);
    s.melt.scale.setScalar(pulse);
    s.craterGlow.material.opacity = 0.5 + 0.3 * Math.sin(t * 3.1);
  };

  return s;
}
