import { TL, SLAB_TOP_PTS } from './config.js';
import { seafloorDisp, seafloorDispX, frontFactor } from './deform.js';
import { interpY } from './interp.js';

// Animate the locked / strain-accumulation stage (t in 0..TL.LOCK_END)
export function tickLocked(g, t) {
  const creep = (t / TL.LOCK_END) * 1.2;
  // Pre-quake strain: coast slowly drags down, inland bulges up (elastic
  // rebound loading, 500-1000 yrs compressed into this stage).
  const load = creep / 1.2;
  g.ovpMap.indices.forEach((vi, k) => {
    const x = g.ovpMap.xs[k];
    const strain = -0.35 * load * Math.exp(-((x + 28) ** 2) / (2 * 12 * 12))
                 + 0.3 * load * Math.exp(-((x + 44) ** 2) / (2 * 12 * 12));
    g.ovp.geometry.attributes.position.setY(vi, ovpY(x) + strain);
  });
  g.ovp.geometry.attributes.position.needsUpdate = true;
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


  g.hypocenter.visible = true;
  g.hypocenter.scale.setScalar(1 + 0.6 * Math.sin(rt * 0.6));

  if (wavesOn) {
    g.shell.visible = true;
    const ss = 1 + (rt % 40) * 0.9;
    g.shell.scale.set(ss, ss * 0.7, ss);
    g.shell.material.opacity = Math.max(0, 0.3 - (rt % 40) * 0.007);
  } else {
    g.shell.visible = false;
  }
}

// Applies (or reapplies) seafloor displacement. f(x) returns 0..1 progress.
export function applySeafloor(g, slip, f) {
  // Vertical: trench uplift + coastal subsidence. Horizontal: the whole
  // margin snaps east (+x) as the compressed plate releases its spring.
  const move = (map, mesh, baseY) => {
    map.indices.forEach((vi, k) => {
      const x = map.xs[k];
      mesh.geometry.attributes.position.setY(vi, baseY(x) + seafloorDisp(x, slip) * f(x));
      mesh.geometry.attributes.position.setX(vi, x + seafloorDispX(x, slip) * f(x));
    });
    mesh.geometry.attributes.position.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  };
  move(g.slabMap, g.slab, slabY);
  move(g.ovpMap, g.ovp, ovpY);

  // water and clay ride the seafloor vertically so nothing detaches
  g.waterMap.indices.forEach((vi, k) => {
    const x = g.waterMap.xs[k];
    g.water.geometry.attributes.position.setY(vi, 0.2 + seafloorDisp(x, slip) * f(x));
  });
  g.water.geometry.attributes.position.needsUpdate = true;
  g.water.geometry.computeVertexNormals();

  if (g.clay) {
    const cpos = g.clay.geometry.attributes.position;
    for (let i = 0; i < g.faultShallowPts.length; i++) {
      const [x, y] = g.faultShallowPts[i];
      const mv = seafloorDisp(x, slip) * f(x);
      cpos.setXYZ(i * 2, x + seafloorDispX(x, slip) * f(x), y + 0.05 + mv, -28);
      cpos.setXYZ(i * 2 + 1, x + seafloorDispX(x, slip) * f(x), y + 0.05 + mv, 28);
    }
    cpos.needsUpdate = true;
  }
}

// Resets plates to rest geometry (used when scrubbing backward).
export function resetPlates(g) {
  applySeafloor(g, 0, () => 0);
  const cAttr = g.fault.geometry.attributes.color;
  for (let i = 0; i < g.faultPts.length; i++) {
    cAttr.setXYZ(i * 2, 0.1, 0.7, 0.35);
    cAttr.setXYZ(i * 2 + 1, 0.1, 0.7, 0.35);
  }
  cAttr.needsUpdate = true;
  g.hypocenter.visible = false;
  g.shell.visible = false;
  g.flood.material.opacity = 0;
  g.markers.forEach(m => (m.visible = false));
  const pos = g.water.geometry.attributes.position;
  g.waterMap.indices.forEach((vi, k) => {
    pos.setY(vi, 0.2);
    pos.setX(vi, g.waterMap.xs[k]);
  });
  pos.needsUpdate = true;
  g.water.geometry.computeVertexNormals();
  g.drill.visible = false;
  if (g.clay) {
    const cpos = g.clay.geometry.attributes.position;
    for (let i = 0; i < g.faultShallowPts.length; i++) {
      const [x, y] = g.faultShallowPts[i];
      cpos.setXYZ(i * 2, x, y + 0.05, -28);
      cpos.setXYZ(i * 2 + 1, x, y + 0.05, 28);
    }
    cpos.needsUpdate = true;
  }
}

function slabY(x) { return interpY(SLAB_TOP_PTS, x); }

function ovpY(x) {
  return interpY([[-52, 1.6], [-46, 1.4], [-40, 1.1], [-34, 0.7], [-28, 0.35],
    [-24, 0.15], [-20, 0.0], [-16, -1.2], [-12, -2.7], [-8, -4.5], [-4, -6.5],
    [-2, -7.6], [0, -8.4]], x);
}
