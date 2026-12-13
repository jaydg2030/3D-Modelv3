import { TL, SLAB_TOP_PTS } from './config.js';
import { seafloorDisp, seafloorDispX, smoothstep } from './deform.js';
import { interpY } from './interp.js';

// Elastic-strain profile of the overriding plate: the coast sags (negative)
// while the inland side bulges up (positive). load runs 0 (nothing stored)
// to 1 (fully loaded, ready to snap). Reused by the locked stage to build
// the strain and by the rupture stage to release it smoothly — so the
// motion never jumps between the two stages.
export function lockedStrain(x, load) {
  return -0.35 * load * Math.exp(-((x + 28) ** 2) / (2 * 12 * 12))
       + 0.3 * load * Math.exp(-((x + 44) ** 2) / (2 * 12 * 12));
}

// Animate the locked / strain-accumulation stage (t in 0..TL.LOCK_END).
// Visible buildup, physics-accurate: the overriding plate's leading edge
// is COUPLED to the sinking plate, so it is dragged down-and-east with it
// like a stuck edge of a rug while the inland side bulges (elastic strain).
export function tickLocked(g, t) {
  const load = t / TL.LOCK_END;

  // Overriding plate: leading edge (x near -28..-14) dragged down and
  // slightly trench-ward; inland side (x near -44) bulges up. Same
  // lockedStrain profile the rupture stage releases.
  const pos = g.ovp.geometry.attributes.position;
  g.ovpMap.indices.forEach((vi, k) => {
    const x = g.ovpMap.xs[k];
    pos.setY(vi, ovpY(x) + lockedStrain(x, load));
    pos.setX(vi, x - 0.6 * load * Math.exp(-((x + 24) ** 2) / (2 * 10 * 10)));
  });
  pos.needsUpdate = true;
  g.ovp.geometry.computeVertexNormals();

  // The ocean surface follows the dragged-down seafloor near the coast.
  const wpos = g.water.geometry.attributes.position;
  g.waterMap.indices.forEach((vi, k) => {
    const x = g.waterMap.xs[k];
    wpos.setY(vi, 0.2 + lockedStrain(x, load));
  });
  wpos.needsUpdate = true;
  g.water.geometry.computeVertexNormals();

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

  // The displacement ramps in over the first seconds instead of appearing
  // all at once, so the stage change never looks like a switch being flipped.
  const ramp = smoothstep(0, 25, rt);
  applySeafloor(g, slip, x => frontFactor(x, xFront) * ramp);

  // The strain stored during the locked stage releases GRADUALLY as the
  // rupture progresses (elastic rebound), not instantaneously.
  const release = 1 - smoothstep(0, TL.RUPTURE_SPAN * 0.45, rt);
  const pos = g.ovp.geometry.attributes.position;
  g.ovpMap.indices.forEach((vi, k) => {
    const x = g.ovpMap.xs[k];
    pos.setY(vi, ovpY(x) + seafloorDisp(x, slip) * frontFactor(x, xFront) * ramp
                   + lockedStrain(x, release));
    pos.setX(vi, x + seafloorDispX(x, slip) * frontFactor(x, xFront) * ramp);
  });
  pos.needsUpdate = true;
  g.ovp.geometry.computeVertexNormals();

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

  // the thin basalt cap must ride the slab exactly, or it intersects the
  // slab while the fault moves and the surface flickers
  if (g.ocMap) {
    const cpos = g.oceanicCrust.geometry.attributes.position;
    g.ocMap.indices.forEach((vi, k) => {
      const x = g.ocMap.xs[k];
      cpos.setY(vi, slabY(x) + 0.05 + seafloorDisp(x, slip) * f(x));
      cpos.setX(vi, x + seafloorDispX(x, slip) * f(x));
    });
    cpos.needsUpdate = true;
  }

  // water rides the seafloor vertically so nothing detaches
  g.waterMap.indices.forEach((vi, k) => {
    const x = g.waterMap.xs[k];
    g.water.geometry.attributes.position.setY(vi, 0.2 + seafloorDisp(x, slip) * f(x));
  });
  g.water.geometry.attributes.position.needsUpdate = true;
  g.water.geometry.computeVertexNormals();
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
}

function slabY(x) { return interpY(SLAB_TOP_PTS, x); }

function ovpY(x) {
  return interpY([[-52, 1.6], [-46, 1.4], [-40, 1.1], [-34, 0.7], [-28, 0.35],
    [-24, 0.15], [-20, 0.0], [-16, -1.2], [-12, -2.7], [-8, -4.5], [-4, -6.5],
    [-2, -7.6], [0, -8.4]], x);
}
