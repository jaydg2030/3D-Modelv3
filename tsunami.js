import { TL, OVP_TOP } from './config.js';
import { waveElev } from './deform.js';
import { interpY } from './interp.js';

// Animate the tsunami stage (t >= TL.RUPTURE_END).
// One continuous story: the bump the rupture left behind peels off into
// a wave train that marches landward, grows as it shoals, floods the
// coast when the crest arrives, then slowly drains back.
//
// Inundation is terrain-following: the land water sheet's surface is set
// to the flood level where the ground is BELOW that level, and tucked
// just under the ground where it is higher. The shoreline therefore
// emerges from the actual topography — the front advances unevenly
// around higher ground, reaches the low-lying city, and keeps a
// continuous connection with the offshore water. No rectangular edge.

// Ground height of the coastal strip (matches the plate's top surface).
function groundY(x) {
  return interpY(OVP_TOP, x);
}

// Elevation of the coastal land, in scene units, used as the inundation
// ceiling: water can rise to the height of the small terrace near the
// back of the plain but never spills over the whole continent.
const FLOOD_CEILING = 1.15;

export function tickTsunami(g, t, slip, wavesOn) {
  const tau = t - TL.RUPTURE_END;

  g.waterMap.indices.forEach((vi, k) => {
    const x = g.waterMap.xs[k];
    g.water.geometry.attributes.position.setY(vi, 0.2 + waveElev(x, 0, tau, slip));
  });
  g.water.geometry.attributes.position.needsUpdate = true;
  g.water.geometry.computeVertexNormals();

  // Flood level: rises as the crest arrives (tau ~ 135 s), pushes inland
  // over the following ~90 s, then drains back after the wave passes.
  const floodIn = Math.min(1, Math.max(0, (tau - 135) / 90));
  const floodOut = 1 - Math.min(1, Math.max(0, (tau - 270) / 60));
  const flood = floodIn * floodOut;
  const level = flood * FLOOD_CEILING;

  const fpos = g.flood.geometry.attributes.position;
  g.floodMap.indices.forEach((vi, k) => {
    const x = g.floodMap.xs[k];
    const gy = groundY(x);
    if (gy < level) {
      // submerged: surface sits at the flood level
      fpos.setY(vi, level + 0.02);
    } else {
      // dry: hide just below the ground so no edge line is visible
      fpos.setY(vi, gy - 0.12);
    }
  });
  fpos.needsUpdate = true;
  g.flood.geometry.computeVertexNormals();
  g.flood.material.opacity = flood * 0.72;

  // Tide-gauge markers appear once the wave nears the coast.
  const show = tau > 90;
  g.markers.forEach(m => (m.visible = show));
}
