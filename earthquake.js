import { TL, SLAB_TOP_PTS } from './config.js';
import { seafloorDisp, frontFactor } from './deform.js';

// Animate the locked / strain-accumulation stage (t in 0..TL.LOCK_END)
export function tickLocked(g, t) {
  const creep = (t / TL.LOCK_END) * 1.2;
  g.springs.forEach(s => { s.scale.x = 1 + creep * 0.55; });
  g.arrows.forEach(a => {
    const cyc = ((a.userData.t0 + t) % 17) / 17;
    a.position.x = a.userData.homeX - cyc * 6;
  });
}

// Animate the rupture stage (t in TL.LOCK_END..TL.RUPTURE_END)
export function tickRupture(g, t, slip, wavesOn) {
  const rt = t - TL.LOCK_END;
  const frac = Math.min(1, rt / TL.RUPTURE_SPAN);
  const xFront = -10 + frac * 13;

  applySeafloor(g, slip, x => frontFactor(x, xFront));

  // Fault ribbon heats up as the front passes
  const cAttr = g.fault.geometry.attributes.color;
  for (let i = 0; i < g.faultPts.length; i++) {
    const f = frontFactor(g.faultPts[i][0], xFront);
    const r = 0.1 + f * 0.9, gr = 0.7 - f * 0.55, b = 0.35 - f * 0.3;
    cAttr.setXYZ(i * 2, r, gr, b);
    cAttr.setXYZ(i * 2 + 1, r, gr, b);
  }
  cAttr.needsUpdate = true;

  const relax = 1 - frac;
  g.springs.forEach(s => { s.scale.x = 1 + relax * 0.55; });

  g.hypocenter.visible = true;
  g.hypocenter.scale.setScalar(1 + 0.6 * Math.sin(rt * 0.6));

  if (wavesOn) {
    g.rings.forEach((ring, i) => {
      const local = ((rt / 10 + 6 - i * 1.3) % 6);
      if (rt / 10 > i * 1.3) {
        ring.visible = true;
        const s = 1 + local * 9;
        ring.scale.set(s, s, 1);
        ring.material.opacity = Math.max(0, 0.7 - local * 0.12);
      } else ring.visible = false;
    });
    g.shell.visible = true;
    const ss = 1 + (rt % 40) * 0.9;
    g.shell.scale.set(ss, ss * 0.7, ss);
    g.shell.material.opacity = Math.max(0, 0.3 - (rt % 40) * 0.007);
  } else {
    g.rings.forEach(r => (r.visible = false));
    g.shell.visible = false;
  }
}

// Applies (or reapplies) seafloor displacement. f(x) returns 0..1 progress.
export function applySeafloor(g, slip, f) {
  g.slabMap.indices.forEach((vi, k) => {
    const x = g.slabMap.xs[k];
    g.slab.geometry.attributes.position.setY(vi, slabY(x) + seafloorDisp(x, slip) * f(x));
  });
  g.slab.geometry.attributes.position.needsUpdate = true;
  g.slab.geometry.computeVertexNormals();

  g.ovpMap.indices.forEach((vi, k) => {
    const x = g.ovpMap.xs[k];
    g.ovp.geometry.attributes.position.setY(vi, ovpY(x) + seafloorDisp(x, slip) * f(x));
  });
  g.ovp.geometry.attributes.position.needsUpdate = true;
  g.ovp.geometry.computeVertexNormals();
}

// Resets plates to rest geometry (used when scrubbing backward).
export function resetPlates(g) {
  applySeafloor(g, 0, () => 0);
  g.springs.forEach(s => { s.scale.x = 1; });
  const cAttr = g.fault.geometry.attributes.color;
  for (let i = 0; i < g.faultPts.length; i++) {
    cAttr.setXYZ(i * 2, 0.1, 0.7, 0.35);
    cAttr.setXYZ(i * 2 + 1, 0.1, 0.7, 0.35);
  }
  cAttr.needsUpdate = true;
  g.hypocenter.visible = false;
  g.shell.visible = false;
  g.rings.forEach(r => (r.visible = false));
  g.flood.material.opacity = 0;
  g.markers.forEach(m => (m.visible = false));
  const pos = g.water.geometry.attributes.position;
  g.waterMap.indices.forEach((vi, k) => pos.setY(vi, 0.2));
  pos.needsUpdate = true;
  g.water.geometry.computeVertexNormals();
}

function interpY(pts, x) {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    if (x >= pts[i][0] && x <= pts[i + 1][0]) {
      const t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]);
      return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t;
    }
  }
  return pts[pts.length - 1][1];
}

function slabY(x) { return interpY(SLAB_TOP_PTS, x); }

function ovpY(x) {
  return interpY([[-52, 1.6], [-46, 1.4], [-40, 1.1], [-34, 0.7], [-28, 0.35],
    [-24, 0.15], [-20, 0.0], [-16, -1.2], [-12, -2.7], [-8, -4.5], [-4, -6.5],
    [-2, -7.6], [0, -8.4]], x);
}
