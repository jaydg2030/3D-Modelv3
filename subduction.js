import * as THREE from 'three';
import { Z_HALF, SLAB_TOP_PTS, OVP_TOP } from './config.js';
import { interpY } from './interp.js';

// General subduction-process layer: slab dehydration, mantle wedge melting,
// magma rising, and the volcanic arc. All visuals are illustrative.

function slabDepthAt(x) { return interpY(SLAB_TOP_PTS, x); }

export function buildSubduction(scene) {
  const s = {};

  // Volcanic arc sits well landward of the trench, above where the slab
  // releases water at ~100 km depth (illustrative placement).
  const arcX = -40;
  s.arcX = arcX;

  // ---- Dehydration: droplets leave the slab where it is 20-90 km deep and
  // rise into the mantle wedge (through SOLID rock, not an open cavity).
  s.droplets = [];
  const dropGeo = new THREE.SphereGeometry(0.26, 8, 8);
  const dropMat = new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.85 });
  for (let i = 0; i < 30; i++) {
    const x0 = -16 - Math.random() * 26; // slab is deep enough along this stretch
    const d = slabDepthAt(x0);
    if (d > -14) continue;
    const mesh = new THREE.Mesh(dropGeo, dropMat);
    mesh.userData = {
      x0, y0: d + 0.4,
      phase: Math.random(), speed: 0.045 + Math.random() * 0.06,
      riseH: Math.min(Math.abs(d) - 3, 10),
    };
    mesh.visible = false;
    scene.add(mesh);
    s.droplets.push(mesh);
  }

  // ---- Partial-melt zone inside the solid mantle wedge, directly above
  // the dehydrating slab section and directly below the arc volcano.
  s.melt = new THREE.Mesh(
    new THREE.SphereGeometry(1.7, 24, 20),
    new THREE.MeshStandardMaterial({
      color: 0xff6a2a, emissive: 0xd33d0a, emissiveIntensity: 0.9,
      roughness: 0.35, transparent: true, opacity: 0.95,
    }));
  s.melt.position.set(arcX, slabDepthAt(arcX) + 5.4, 0);
  s.melt.visible = false;
  s.melt.userData.infoKey = 'melt';
  scene.add(s.melt);

  // ---- Magma conduit: from the melt zone up through the overriding plate
  // to the volcano at the surface.
  const meltTop = s.melt.position.y + 1.4;
  const conH = 1.9 - meltTop;
  const conGeo = new THREE.CylinderGeometry(0.55, 1.1, conH, 12, 1, false);
  s.conduit = new THREE.Mesh(conGeo, new THREE.MeshStandardMaterial({
    color: 0xff7a30, emissive: 0xc23808, emissiveIntensity: 0.8,
    roughness: 0.4, transparent: true, opacity: 0.9,
  }));
  s.conduit.position.set(arcX, meltTop + conH / 2, 0);
  s.conduit.visible = false;
  scene.add(s.conduit);

  // ---- Volcanic arc cone on the overriding plate surface
  const VOLC_H = 6;
  s.volcano = new THREE.Mesh(
    new THREE.ConeGeometry(3.4, VOLC_H, 28),
    new THREE.MeshStandardMaterial({ color: 0x8a5a3c, roughness: 0.9, flatShading: true }));
  // Volcano sits ON the overriding-plate surface (OVP_TOP is ~1.1 at x=-40),
  // directly above the melt zone its conduit feeds.
  const volcBase = interpY(OVP_TOP, arcX);
  s.volcano.position.set(arcX, volcBase + VOLC_H / 2, 0);
  s.volcano.visible = false;
  s.volcano.userData.infoKey = 'volcano';
  scene.add(s.volcano);

  // Crater glow
  s.craterGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 14, 10),
    new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0 }));
  s.craterGlow.position.set(arcX, volcBase + VOLC_H - 0.3, 0);
  scene.add(s.craterGlow);

  // ---- Wadati-Benioff earthquake dots following the slab dip
  s.quakeDots = new THREE.Group();
  const dotGeo = new THREE.SphereGeometry(0.22, 8, 8);
  const colors = { shallow: 0xffd24a, mid: 0xff8a3c, deep: 0xff5030 };
  const mats = Object.fromEntries(Object.entries(colors).map(
    ([k, c]) => [k, new THREE.MeshBasicMaterial({ color: c })]));
  for (let i = 0; i < 110; i++) {
    const x = 2 - Math.random() * 56;
    const d = slabDepthAt(x);
    if (d > -6 || x > 0) continue;
    const depthKm = -d * 2.4; // illustrative km scale for labeling
    const band = depthKm < 70 ? 'shallow' : depthKm < 300 ? 'mid' : 'deep';
    const dot = new THREE.Mesh(dotGeo, mats[band]);
    const jitter = (Math.random() - 0.3) * 2.2;
    dot.position.set(x + jitter * 0.4, d - Math.abs(jitter), (Math.random() - 0.5) * Z_HALF * 1.6);
    dot.userData = { infoKey: 'wb', depthKm: Math.round(depthKm) };
    s.quakeDots.add(dot);
  }
  s.quakeDots.visible = false;
  scene.add(s.quakeDots);

  s.showSubduction = (on) => {
    s.quakeDots.visible = on;
    s.volcano.visible = on;
    s.conduit.visible = on;
    s.melt.visible = on;
    s.droplets.forEach(d => (d.visible = on));
    if (!on) s.craterGlow.material.opacity = 0;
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
    s.craterGlow.material.opacity = s.volcano.visible ? 0.5 + 0.3 * Math.sin(t * 3.1) : 0;
  };

  return s;
}
