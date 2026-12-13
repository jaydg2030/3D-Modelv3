import { TL } from './config.js';
import { waveElev } from './deform.js';

// Animate the tsunami stage (t >= TL.RUPTURE_END).
// One continuous story: the bump the rupture left behind peels off into
// a wave train that marches landward, grows as it shoals, floods the
// coast when the crest arrives, then slowly drains back.
export function tickTsunami(g, t, slip, wavesOn) {
  const tau = t - TL.RUPTURE_END;

  g.waterMap.indices.forEach((vi, k) => {
    const x = g.waterMap.xs[k];
    g.water.geometry.attributes.position.setY(vi, 0.2 + waveElev(x, 0, tau, slip));
  });
  g.water.geometry.attributes.position.needsUpdate = true;
  g.water.geometry.computeVertexNormals();

  // The wave crest reaches the shoreline (x = -25) about 135 s after the
  // rupture ends; flooding only starts when it actually makes landfall,
  // then pushes inland over the following minute and a half.
  const floodIn = Math.min(1, Math.max(0, (tau - 135) / 90));
  // ...and drains back after the wave passes (tau > 270).
  const floodOut = 1 - Math.min(1, Math.max(0, (tau - 270) / 60));
  const flood = floodIn * floodOut;
  g.flood.material.opacity = flood * 0.7;
  g.flood.scale.set(Math.max(0.01, flood), 1.4, 1);
  g.flood.position.set(-20 - 9.5 * flood, 0.3 + flood * 0.8, 0);

  // Tide-gauge markers appear once the wave nears the coast.
  const show = tau > 90;
  g.markers.forEach(m => (m.visible = show));
}
