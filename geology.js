import * as THREE from 'three';
import { COL, Z_HALF, SLAB_TOP_PTS } from './config.js';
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

const slabTop = SLAB_TOP_PTS.map(p => p.slice());
const slabBottom = slabTop.map(([x, y]) => [x, y - 7]);
const slabRing = [...slabTop, ...slabBottom.slice().reverse()];

const ovpTop = [
  [-52, 1.6], [-46, 1.4], [-40, 1.1], [-34, 0.7], [-28, 0.35], [-24, 0.15],
  [-20, 0.0], [-16, -1.2], [-12, -2.7], [-8, -4.5], [-4, -6.5], [-2, -7.6], [0, -8.4],
];
const ovpBottom = [[0, -8.4], [-6, -12], [-12, -15], [-24, -16], [-38, -16], [-52, -16]];
const ovpRing = [...sampleList(ovpTop, 1.5), ...ovpBottom.slice(1).reverse()];

const wedgeRing = [
  ...SLAB_TOP_PTS.filter(p => p[0] <= 0),
  [-35, -17], [-28, -16.5], [-16, -15.5], [-8, -13.2],
];

// sits exactly under the slab, so the two layers no longer overlap and flicker
const asthRing = [[-52, -44], [-52, -16], [-35, -17], ...slabBottom.slice().reverse(), [62, -44]];

const waterTop = sampleList([[-20, 0.2], [62, 0.2]], 2);
const waterBottom = [[62, -4.9], [44, -5.0], [30, -5.3], [18, -6.1], [9, -7.1], [3, -7.9], [0, -8.3], [-4, -9.2], [-8, -4.4], [-12, -2.6], [-16, -1.1], [-20, 0.1]];
const waterRing = [...waterTop, ...waterBottom.reverse()];

const faultPts = slabTop.filter(p => p[0] <= 2 && p[0] >= -33);

export function buildGeology(scene) {
  const g = {};

  g.asth = blockFromRing(asthRing, mat(COL.asth, { roughness: 1 }));
  scene.add(g.asth);

  g.wedge = blockFromRing(wedgeRing, mat(COL.wedge, { roughness: 0.95 }));
  scene.add(g.wedge);

  g.slab = blockFromRing(slabRing, mat(COL.slab));
  scene.add(g.slab);
  g.slabMap = surfaceMap(g.slab, sampleList(slabTop, 2));

  const ocTop = sampleList(slabTop.filter(p => p[0] >= 1), 2);
  const ocRing = [...ocTop, ...ocTop.map(([x, y]) => [x, y - 0.9]).reverse()];
  g.oceanicCrust = blockFromRing(ocRing, mat(COL.oceanicCrust));
  g.oceanicCrust.scale.z = 1.006;
  g.oceanicCrust.position.y = 0.04;
  scene.add(g.oceanicCrust);

  g.ovp = blockFromRing(ovpRing, mat(COL.contCrust));
  scene.add(g.ovp);
  g.ovpMap = surfaceMap(g.ovp, sampleList(ovpTop, 1.5));

  const waterMat = new THREE.MeshPhysicalMaterial({
    color: COL.oceanWater, transparent: true, opacity: 0.62,
    roughness: 0.25, side: THREE.DoubleSide,
  });
  g.water = blockFromRing(waterRing, waterMat);
  scene.add(g.water);
  g.waterMap = surfaceMap(g.water, waterTop);

  // Megathrust fault ribbon with vertex colors (green = locked, orange = ruptured)
  const fgeo = new THREE.BufferGeometry();
  const fpos = [];
  for (let i = 0; i < faultPts.length; i++) {
    const [x, y] = faultPts[i];
    for (const z of [-Z_HALF, Z_HALF]) fpos.push(x, y + 0.18, z);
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
  g.fault = new THREE.Mesh(fgeo, new THREE.MeshBasicMaterial({
    vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.6, depthTest: false,
  }));
  g.fault.renderOrder = 2;
  g.fault.userData.infoKey = 'fault';
  scene.add(g.fault);

  // Strain springs in the locked zone
  g.springs = [];
  const springMat = new THREE.MeshStandardMaterial({ color: 0xffd166, roughness: 0.4, emissive: 0x6b4a00, transparent: true, depthTest: false });
  const springPts = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    springPts.push(new THREE.Vector3(0, Math.sin(t * Math.PI * 6) * 0.9, Math.cos(t * Math.PI * 6) * 0.9));
  }
  const springGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(springPts), 120, 0.22, 6, false);
  for (const z of [-14, 0, 14]) {
    const spring = new THREE.Mesh(springGeo, springMat);
    spring.position.set(-8, -10.7 + 0.9, z);
    spring.rotation.z = Math.PI / 2;
    spring.renderOrder = 3;
    scene.add(spring);
    g.springs.push(spring);
  }

  // Convergence arrows riding the slab toward the trench
  g.arrows = [];
  const arrowGeo = new THREE.ConeGeometry(0.55, 1.6, 10);
  arrowGeo.rotateZ(-Math.PI / 2);
  const arrowMat = new THREE.MeshStandardMaterial({ color: 0x8fd0ff, roughness: 0.3 });
  for (let i = 0; i < 7; i++) {
    const a = new THREE.Mesh(arrowGeo, arrowMat);
    a.userData.t0 = i * 3.4;
    const [x, y] = slabTop[Math.min(6 + i, slabTop.length - 1)];
    a.position.set(x, y + 1.2, (i % 3 - 1) * 14);
    a.userData.homeX = x;
    scene.add(a);
    g.arrows.push(a);
  }

  // Hypocenter marker
  g.hypocenter = new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 20, 20),
    new THREE.MeshBasicMaterial({ color: 0xff3b30 })
  );
  g.hypocenter.position.set(-10, -12.4, 0);
  g.hypocenter.visible = false;
  g.hypocenter.userData.infoKey = 'hypocenter';
  scene.add(g.hypocenter);

  // Seismic wave rings on the ocean surface + underground shell
  g.rings = [];
  for (let i = 0; i < 4; i++) {
    const r = new THREE.Mesh(new THREE.RingGeometry(1, 1.35, 48),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7, side: THREE.DoubleSide }));
    r.rotation.x = -Math.PI / 2;
    r.position.y = 0.35;
    r.visible = false;
    scene.add(r);
    g.rings.push(r);
  }
  g.shell = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xffc46b, transparent: true, opacity: 0.25, wireframe: true })
  );
  g.shell.position.copy(g.hypocenter.position);
  g.shell.visible = false;
  scene.add(g.shell);

  // Coastal city
  const city = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0xd8dde3, roughness: 0.6 }), 40);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 40; i++) {
    const x = -44 + Math.random() * 22;
    const z = -16 + Math.random() * 32;
    const h = 0.6 + Math.random() * 1.8;
    m4.makeScale(0.9 + Math.random() * 0.6, h, 0.9 + Math.random() * 0.6);
    const ground = x < -40 ? 1.1 : x < -28 ? 0.45 : 0.1;
    m4.setPosition(x, ground + h / 2, z);
    city.setMatrixAt(i, m4);
  }
  g.city = city;
  scene.add(city);

  // Inundation sheet over the land
  g.flood = new THREE.Mesh(
    new THREE.PlaneGeometry(19, 30),
    new THREE.MeshPhysicalMaterial({ color: COL.oceanWater, transparent: true, opacity: 0, roughness: 0.3, side: THREE.DoubleSide })
  );
  g.flood.rotation.x = -Math.PI / 2;
  g.flood.position.set(-29, 0.55, 0);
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
    ['Oceanic crust', [30, -8, 28], 20, 'oc crust'],
    ['Oceanic lithosphere', [46, -15, 28], 22, 'lith'],
    ['Continental crust', [-40, -6, 28], 20, 'cont'],
    ['Mantle wedge', [-20, -18, 28], 20, 'wedge'],
    ['Asthenosphere (hot, slow-flowing solid rock)', [6, -37, 28], 22, 'asth'],
    ['Megathrust fault (locked zone)', [-6, -12, 28], 20, 'fault'],
  ];
  for (const [text, pos, w, key] of defs) {
    const s = makeLabel(text, { fontSize: 40 });
    sizeLabel(s, w);
    s.position.set(...pos);
    s.userData.infoKey = key;
    g.labelGroup.add(s);
  }
  scene.add(g.labelGroup);

  g.slab.userData.infoKey = 'pacific';
  g.ovp.userData.infoKey = 'okhotsk';
  g.wedge.userData.infoKey = 'wedge';
  g.asth.userData.infoKey = 'asth';
  g.water.userData.infoKey = 'trench';
  g.oceanicCrust.userData.infoKey = 'oc crust';

  g.faultPts = faultPts;
  return g;
}
