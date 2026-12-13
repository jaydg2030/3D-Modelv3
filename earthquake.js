import { TL, SLAB_TOP_PTS } from './config.js';
import { seafloorDisp, seafloorDispX, frontFactor, smoothstep } from './deform.js';
import { interpY } from './interp.js';

// Elastic-strain profile of the overriding plate, the "ruler pushed against
// a table edge": the leading edge near the trench is pressed DOWN by the
// subducting slab while the land farther inland bows UPWARD, storing
// elastic strain. load runs 0 (nothing stored) to 1 (fully loaded, ready
// to snap). Reused by the locked stage to build the strain and by the
// rupture stage to release it smoothly, so the motion never jumps between
// the two stages.
export function lockedStrain(x, load) {
  const up = 0.42 * load * Math.exp(-((x + 34) ** 2) / (2 * 11 * 11));
  const down = -0.85 * load * Math.exp(-((x + 15) ** 2) / (2 * 6.5 * 6.5));
  return up + down;
}

// Visible down-dip creep of the subducting plate during the locked stage.
// Real creep is 8.3–8.5 cm/yr — invisible at model scale — so the slab
// crawls a short distance down-dip and eases back, twice per stage. Zero
// at load 0 and 1, so the rupture stage inherits no offset to snap back.
const CREEP = { x: -0.8, y: -0.3 }; // down-dip unit direction, scaled
export function creepDist(load) {
  return 0.8 * (0.5 - 0.5 * Math.cos(2 * Math.PI * load * 2));
}

// Animate the locked / strain-accumulation stage (t in 0..TL.LOCK_END).
// 500–1,000 years compressed into this stage: the plates keep converging
// (orange arrows keep marching) but the megathrust is stuck, so the
// overriding plate slowly bows up over the fault instead of sliding.
// The sea surface stays flat — sea level does not bulge; the story is
// the rising, compressed land and the locked fault.
export function tickLocked(g, t) {
  const load = t / TL.LOCK_END;

  const pos = g.ovp.geometry.attributes.position;
  g.ovpMap.indices.forEach((vi, k) => {
    const x = g.ovpMap.xs[k];
    pos.setY(vi, ovpY(x) + lockedStrain(x, load));
  });
  pos.needsUpdate = true;
  g.ovp.geometry.computeVertexNormals();

  // The Pacific plate visibly creeps down-dip (subduction in progress)
  // and its stripe texture scrolls toward the trench, so the stage no
  // longer looks frozen while the fault is locked.
  const c = creepDist(load);
  g.slab.position.set(CREEP.x * c, CREEP.y * c, 0);
  g.oceanicCrust.position.set(CREEP.x * c, CREEP.y * c + 0.05, 0);
  if (g.crustTex) g.crustTex.offset.x = (load * 6) % 1;

  // Orange strain meter rises over the coast as elastic strain accumulates.
  g.strainMeter.visible = true;
  g.strainMeter.scale.set(1, 0.06 + 0.94 * load, 1);
}

// Convergence arrows march all three stages: plate motion never stops.
export function tickArrows(g, t) {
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
  // rupture progresses (elastic rebound), not instantaneously — the orange
  // strain meter falls back down with it.
  const release = 1 - smoothstep(0, TL.RUPTURE_SPAN * 0.45, rt);
  g.strainMeter.visible = release > 0.01;
  g.strainMeter.scale.set(1, Math.max(0.001, release), 1);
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

  // the ocean surface is displaced ONLY where the seafloor moves — the
  // uplifted seafloor pushes the water above it into the tsunami bump.
  const wpos = g.water.geometry.attributes.position;
  g.waterMap.indices.forEach((vi, k) => {
    const x = g.waterMap.xs[k];
    wpos.setY(vi, 0.2 + seafloorDisp(x, slip) * f(x));
  });
  wpos.needsUpdate = true;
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
  g.strainMeter.visible = false;
  g.flood.material.opacity = 0;
  g.markers.forEach(m => (m.visible = false));
  g.slab.position.set(0, 0, 0);
  g.oceanicCrust.position.set(0, 0.05, 0);
  const pos = g.water.geometry.attributes.position;
  g.waterMap.indices.forEach(vi => pos.setY(vi, 0.2));
  pos.needsUpdate = true;
  g.water.geometry.computeVertexNormals();
}

function slabY(x) { return interpY(SLAB_TOP_PTS, x); }

function ovpY(x) {
  return interpY([[-52, 1.6], [-46, 1.4], [-40, 1.1], [-34, 0.7], [-28, 0.35],
    [-24, 0.15], [-20, 0.0], [-16, -1.2], [-12, -2.7], [-8, -4.5], [-4, -6.5],
    [-2, -7.6], [0, -8.4]], x);
}
