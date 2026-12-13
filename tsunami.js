import { TL } from './config.js';
import { waveElev } from './deform.js';

// Animate the tsunami stage (t >= TL.RUPTURE_END)
export function tickTsunami(g, t, slip, wavesOn) {
  const tau = t - TL.RUPTURE_END;

  {
    g.waterMap.indices.forEach((vi, k) => {
      const x = g.waterMap.xs[k];
      g.water.geometry.attributes.position.setY(vi, 0.2 + waveElev(x, 0, tau, slip));
    });
    g.water.geometry.attributes.position.needsUpdate = true;
    g.water.geometry.computeVertexNormals();
  }

  // The wave crest reaches the shoreline (x ~ -25) about 96 s after the
  // rupture ends; flooding only starts when it actually makes landfall,
  // then pushes inland over the following half minute.
  const floodIn = Math.min(1, Math.max(0, (tau - 96) / 50));
  g.flood.material.opacity = floodIn * 0.7;
  // water spreads inland from the shoreline
  g.flood.scale.set(Math.max(0.01, floodIn), 1.4, 1);
  g.flood.position.set(-20 - 9.5 * floodIn, 0.3 + floodIn * 0.8, 0);

  const show = tau > 40;
  g.markers.forEach(m => (m.visible = show));
  g.drill.visible = g.drill && tau > 0 && tau < 45;
}
