import * as THREE from 'three';
import { COL, Z_HALF, SLAB_TOP_PTS, OVP_TOP } from './config.js';
import { interpY } from './interp.js';
import { lockedStrain } from './earthquake.js';
import { makeLabel, sizeLabel } from './labels.js';

function shapeFromRing(pts) {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
  s.closePath();
  return s;
}

function blockFromRing(ring, mat) {
  const geo = new THREE.ExtrudeGeometry(shapeFromRing(ring), {
    depth: Z_HALF * 2, bevelEnabled: false,
  });
  geo.translate(0, 0, -Z_HALF);
  return new THREE.Mesh(geo, mat);
}

function sampleList(pts, step) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const n = Math.max(1, Math.round((x1 - x0) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
    }
  }
  out.push(pts[pts.length - 1].slice());
  return out;
}

// Maps top-surface vertices of a block to their x coordinate so animation
// code can displace only the top surface.
function surfaceMap(mesh, samples) {
  const key = new Map();
  samples.forEach(([x, y], i) => key.set(`${x.toFixed(2)}|${y.toFixed(2)}`, i));
  const pos = mesh.geometry.attributes.position;
  const indices = [];
  const xs = [];
  for (let v = 0; v < pos.count; v++) {
    const k = `${pos.getX(v).toFixed(2)}|${pos.getY(v).toFixed(2)}`;
    if (key.has(k)) { indices.push(v); xs.push(samples[key.get(k)][0]); }
  }
  return { indices, xs };
}

const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({
  color, roughness: 0.85, metalness: 0.05, ...opts,
});

const slabTopS = sampleList(SLAB_TOP_PTS, 2); // dense top surface incl. real vertices
const slabBottomS = slabTopS.map(([x, y]) => [x, y - 7]);
const slabRing = [...slabTopS, ...slabBottomS.slice().reverse()];

const ovpTopS = sampleList(OVP_TOP, 1.5);
// Bottom of the overriding plate rides a fixed height above the slab top
// (the plate interface) until the slab is deeper than the plate bottom,
// then flattens. Near the trench it tapers into the slab top so the two
// plates meet at the trench exactly like the real plate contact.
const ovpBottomS = [];
for (let x = 0; x >= -64; x -= 2) {
  const b = Math.max(interpY(SLAB_TOP_PTS, x) + 0.85, -18.4);
  ovpBottomS.push([x, Math.min(b, interpY(OVP_TOP, x) - 0.3)]);
}
const ovpRing = [...ovpTopS, ...ovpBottomS];

// Mantle wedge: solid hot rock filling the gap between the descending slab
// and the overriding plate (NOT a magma cavity). Its top tucks slightly up
// inside the overriding plate so no void opens between the two solids.
const wedgeRing = [
  ...sampleList(SLAB_TOP_PTS.filter(p => p[0] <= -6), 1.5),
  ...ovpBottomS.filter(([x]) => x <= -6).map(([x, y]) => [x, y + 0.1]),
];

// Asthenosphere fills everything below the slab bottom (its top follows the
// slab exactly, offset slightly so the faces never coincide and flicker).
const asthRing = [
  ...slabBottomS.map(([x, y]) => [x, y - 0.01]).reverse(),
  [-64, -70], [72, -70],
];

const COAST_X = -25; // where the overriding plate surface crosses sea level

const faultPts = SLAB_TOP_PTS.filter(p => p[0] <= 2 && p[0] >= -33);

export function buildGeology(scene) {
  const g = {};

  g.asth = blockFromRing(asthRing, mat(COL.asth, { roughness: 1 }));
  g.asth.receiveShadow = true;
  scene.add(g.asth);

  const wedgeMat = mat(COL.wedge, { roughness: 0.95, emissive: COL.wedge, emissiveIntensity: 0.25 });
  g.wedge = blockFromRing(wedgeRing, wedgeMat);
  g.wedge.receiveShadow = true;
  scene.add(g.wedge);

  // The descending Pacific plate as ONE continuous body from the deep ocean
  // to the model's landward edge — it never detaches or ends mid-mantle.
  const slabMat = mat(COL.slab, { emissive: COL.slab, emissiveIntensity: 0.35 });
  g.slab = blockFromRing(slabRing, slabMat);
  g.slab.castShadow = true;
  g.slab.receiveShadow = true;
  scene.add(g.slab);
  g.slabMap = surfaceMap(g.slab, slabTopS);
  g.slab.userData.infoKey = 'lith';

  // Oceanic crust: thin basalt cap riding the whole top of the slab,
  // drawn slightly proud of it so both layers stay visible without flicker.
  // A faint stripe pattern lets the eye see the plate creeping down-dip
  // during the locked stage (the texture scrolls with the creep).
  const texCanvas = document.createElement('canvas');
  texCanvas.width = texCanvas.height = 64;
  const tctx = texCanvas.getContext('2d');
  tctx.fillStyle = '#ffffff';
  tctx.fillRect(0, 0, 64, 64);
  tctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  tctx.fillRect(0, 0, 22, 64);
  const crustTex = new THREE.CanvasTexture(texCanvas);
  crustTex.wrapS = crustTex.wrapT = THREE.RepeatWrapping;
  crustTex.repeat.set(1 / 6, 1 / 6);
  const ocRing = [...slabTopS, ...slabTopS.map(([x, y]) => [x, y - 0.5]).reverse()];
  g.oceanicCrust = blockFromRing(ocRing, mat(COL.oceanicCrust, {
    emissive: COL.oceanicCrust, emissiveIntensity: 0.45, map: crustTex,
  }));
  g.oceanicCrust.scale.z = 1.006;
  g.oceanicCrust.position.y = 0.05;
  scene.add(g.oceanicCrust);
  g.ocMap = surfaceMap(g.oceanicCrust, slabTopS);
  g.crustTex = crustTex;
  g.oceanicCrust.userData.infoKey = 'oc crust';

  g.ovp = blockFromRing(ovpRing, mat(COL.contCrust));
  g.ovp.castShadow = true;
  g.ovp.receiveShadow = true;
  scene.add(g.ovp);
  g.ovpMap = surfaceMap(g.ovp, ovpTopS);

  // THE one ocean: a single surface SHEET at sea level — a subdivided plane,
  // not a closed block. It has no underside at all, so water can never
  // render underneath the seafloor; wherever the seabed rises above sea
  // level the sheet is simply hidden behind it. Animators move only the
  // top-surface vertices (g.waterMap).
  const waterGeo = new THREE.PlaneGeometry(72 - COAST_X, Z_HALF * 2, 60, 12);
  waterGeo.rotateX(-Math.PI / 2);
  waterGeo.translate((72 + COAST_X) / 2, 0.2, 0);
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: COL.oceanWater, transparent: true, opacity: 0.55,
    roughness: 0.22, side: THREE.DoubleSide,
  });
  g.water = new THREE.Mesh(waterGeo, waterMat);
  scene.add(g.water);
  // Every vertex of the sheet IS the surface, so map them all directly.
  const wpos0 = g.water.geometry.attributes.position;
  const wIdx = [], wXs = [];
  for (let v = 0; v < wpos0.count; v++) { wIdx.push(v); wXs.push(wpos0.getX(v)); }
  g.waterMap = { indices: wIdx, xs: wXs };

  // Megathrust fault ribbon with vertex colors (green = locked, orange = ruptured)
  const fgeo = new THREE.BufferGeometry();
  const fpos = [];
  for (let i = 0; i < faultPts.length; i++) {
    const [x, y] = faultPts[i];
    for (const z of [-Z_HALF, Z_HALF]) fpos.push(x, y + 0.3, z);
  }
  const fcol = [];
  for (let i = 0; i < faultPts.length * 2; i++) fcol.push(0.1, 0.7, 0.35);
  const fidx = [];
  for (let i = 0; i < faultPts.length - 1; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    fidx.push(a, c, b, b, c, d);
  }
  fgeo.setAttribute('position', new THREE.Float32BufferAttribute(fpos, 3));
  fgeo.setAttribute('color', new THREE.Float32BufferAttribute(fcol, 3));
  fgeo.setIndex(fidx);
  const fgeoMat = new THREE.MeshBasicMaterial({
    vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.55, depthTest: false,
  });
  fgeoMat.depthWrite = false;
  g.fault = new THREE.Mesh(fgeo, fgeoMat);
  g.fault.renderOrder = 2;
  g.fault.userData.infoKey = 'fault';
  scene.add(g.fault);

  // JFAST clay layer removed from the 3D scene: a sub-kilometer-thin clay
  // seam cannot be drawn at model scale without either being invisible or
  // becoming a giant confusing band. The JFAST story is told in the Sources
  // and Systems panels instead, where the core evidence belongs.


    // Convergence arrows riding the slab toward the trench, tilted to follow
  // the local dip so plate motion reads as "diving under Japan".
  g.arrows = [];
  const arrowGeo = new THREE.ConeGeometry(0.55, 1.6, 10);
  arrowGeo.rotateZ(Math.PI / 2); // tip points -x (toward the trench)
  const arrowMat = new THREE.MeshStandardMaterial({
    color: 0xffb340, emissive: 0xffb340, emissiveIntensity: 0.6, roughness: 0.3,
  });
  for (let i = 0; i < 7; i++) {
    const a = new THREE.Mesh(arrowGeo, arrowMat);
    a.userData.t0 = i * 3.4;
    const x = SLAB_TOP_PTS[Math.min(4 + i, SLAB_TOP_PTS.length - 1)][0];
    a.userData.homeX = x;
    const dy = interpY(SLAB_TOP_PTS, x) - interpY(SLAB_TOP_PTS, x - 2);
    a.rotation.z = Math.atan2(dy, 2);
    a.position.set(x, interpY(SLAB_TOP_PTS, x) + 1.2, (i % 3 - 1) * 14);
    scene.add(a);
    g.arrows.push(a);
  }

  // Tells students the orange cones are plate-motion arrows, not water.
  const arrowLabel = makeLabel('Orange arrows: plate motion (8.3\u20138.5 cm/yr)', { fontSize: 36 });
  sizeLabel(arrowLabel, 22);
  arrowLabel.position.set(40, 2.2, -20);
  scene.add(arrowLabel);
  g.arrowLabel = arrowLabel;

  // Elastic-strain gauge: a vertical instrument bar standing in clear water
  // BESIDE the cross-section (offshore of the city), so it can never be
  // mistaken for a strip of levitating land. Rises as strain accumulates
  // during Before, falls as the rupture releases it.
  const gaugeGeo = new THREE.CylinderGeometry(0.45, 0.55, 1, 12);
  gaugeGeo.translate(0, 0.5, 0); // origin at the base so scale.y grows upward
  g.strainMeter = new THREE.Mesh(gaugeGeo, new THREE.MeshStandardMaterial({
    color: 0xff8a30, emissive: 0xff8a30, emissiveIntensity: 0.7, roughness: 0.35,
  }));
  g.strainMeter.position.set(-19, -2.2, 0); // base buried; ground at x=-19 sinks to ~-1.8 at full strain
  g.strainMeter.visible = false;
  scene.add(g.strainMeter);
  const gaugeLabel = makeLabel('Stored elastic strain', { fontSize: 34 });
  sizeLabel(gaugeLabel, 16);
  gaugeLabel.position.set(-19, 9, 0);
  scene.add(gaugeLabel);
  g.gaugeLabel = gaugeLabel;

  // Hypocenter marker
  g.hypocenter = new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 20, 20),
    new THREE.MeshBasicMaterial({ color: 0xff3b30 })
  );
  g.hypocenter.position.set(-10, -12.6, 0);
  g.hypocenter.visible = false;
  g.hypocenter.userData.infoKey = 'hypocenter';
  scene.add(g.hypocenter);

  // Seismic waves: expanding wireframe shell from the hypocenter
  g.shell = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xffc46b, transparent: true, opacity: 0.25, wireframe: true })
  );
  g.shell.position.copy(g.hypocenter.position);
  g.shell.visible = false;
  scene.add(g.shell);

  // Coastal city (buildings sit on the actual plate surface)
  const city = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0xd8dde3, roughness: 0.6 }), 40);
  const m4 = new THREE.Matrix4();
  g.cityData = [];
  for (let i = 0; i < 40; i++) {
    const x = -44 + Math.random() * 22;
    const z = -16 + Math.random() * 32;
    const h = 0.6 + Math.random() * 1.8;
    const sx = 0.9 + Math.random() * 0.6, sz = 0.9 + Math.random() * 0.6;
    m4.makeScale(sx, h, sz);
    const ground = interpY(OVP_TOP, x);
    m4.setPosition(x, ground + h / 2 + 0.05, z);
    city.setMatrixAt(i, m4);
    g.cityData.push({ x, z, h, sx, sz });
  }
  city.castShadow = true;
  g.city = city;
  scene.add(city);

  // Inundation water over the coastal plain: a terrain-following sheet.
  // Each frame the vertices are set to (flood level) where the land is
  // lower than the level, and tucked just BELOW the ground where it is
  // higher — so the shoreline emerges from the real topography, the front
  // advances irregularly around higher ground, and no rectangular edge
  // can ever be seen.
  const floodGeo = new THREE.PlaneGeometry(28, Z_HALF * 2, 28, 16);
  floodGeo.rotateX(-Math.PI / 2);
  floodGeo.translate(-32, 0, 0); // spans x = -46 (inland) .. -18 (shore)
  const floodPos = floodGeo.attributes.position;
  const fIdx = [], fXs = [];
  for (let v = 0; v < floodPos.count; v++) { fIdx.push(v); fXs.push(floodPos.getX(v)); }
  g.floodMap = { indices: fIdx, xs: fXs };
  g.flood = new THREE.Mesh(floodGeo, new THREE.MeshPhysicalMaterial({
    color: COL.oceanWater, transparent: true, opacity: 0, roughness: 0.25,
    side: THREE.DoubleSide,
  }));
  scene.add(g.flood);

  // Observation markers + DART buoy
  g.markers = [];
  const markerDefs = [
    { t: 'Miyako - tide gauge 8.5 m (measured)', z: -15 },
    { t: 'Ishinomaki-Ayukawa - tide gauge 7.6 m (measured)', z: -4 },
    { t: 'Soma - tide gauge 9.3 m (measured)', z: 7 },
  ];
  for (const d of markerDefs) {
    const s = makeLabel(d.t, { fontSize: 40 });
    sizeLabel(s, 26);
    s.position.set(-34, 14 + g.markers.length * 6, 0);
    s.visible = false;
    scene.add(s);
    g.markers.push(s);
  }
  const dart = makeLabel('Deep-ocean tsunami sensor (DART)', { fontSize: 38 });
  sizeLabel(dart, 24);
  dart.position.set(40, 3.5, 0);
  scene.add(dart);
  g.dart = dart;
  const buoy = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.5, 1, 10),
    new THREE.MeshStandardMaterial({ color: 0xf2f2f2 })
  );
  buoy.position.set(40, 0.6, 0);
  scene.add(buoy);

  // Text labels
  g.labelGroup = new THREE.Group();
  const defs = [
    ['Pacific Plate', [48, 1.5, 0], 26, 'pacific'],
    ['Okhotsk Plate (overriding)', [-40, 7, 0], 26, 'okhotsk'],
    ['Japan Trench', [0, 8, 0], 22, 'trench'],
    ['Oceanic crust', [36, -2, 28], 20, 'oc crust'],
    ['Oceanic lithosphere', [52, -9, 28], 22, 'lith'],
    ['Continental crust', [-40, -6, 28], 20, 'cont'],
    ['Mantle wedge (solid rock)', [-30, -21, 28], 20, 'wedge'],
    ['Asthenosphere (hot, slow-flowing solid rock)', [6, -37, 28], 22, 'asth'],
    ['Megathrust fault (locked zone)', [-6, -9, 28], 20, 'fault'],
  ];
  for (const [text, pos, w, key] of defs) {
    const s = makeLabel(text, { fontSize: 40 });
    sizeLabel(s, w);
    s.position.set(...pos);
    s.userData.infoKey = key;
    g.labelGroup.add(s);
  }
  scene.add(g.labelGroup);
  g.labelGroup.add(g.arrowLabel);
  g.labelGroup.add(g.gaugeLabel);

  const surf = g.ovpMap.indices.map((vi, k) => {
    const x = g.ovpMap.xs[k];
    return { vi, x, z: g.ovp.geometry.attributes.position.getZ(vi) };
  });
  g.ovpSurface = surf; // top-surface vertices, reused to anchor buildings
  g.ovp.userData.infoKey = 'okhotsk';
  g.wedge.userData.infoKey = 'wedge';
  g.asth.userData.infoKey = 'asth';
  g.water.userData.infoKey = 'trench';

  g.faultPts = faultPts;
  return g;
}
