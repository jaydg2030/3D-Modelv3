// Shared deformation math used by both the earthquake and tsunami modules.
// Everything here is a simplified, illustrative model scaled for visibility.

export function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

// Uplift near the trench, subsidence near the coast (the "elastic rebound" bulge).
// Horizontal (eastward, +x) motion: trench-ward seafloor lurched
// ~50 m east while the coast snapped east 4–5 m. Scaled into scene units.
export function seafloorDispX(x, slip) {
  return 1.1 * slip * Math.exp(-((x + 2) ** 2) / (2 * 18 * 18));
}

export function seafloorDisp(x, slip) {
  // 7–10 m trench uplift (peak), 0.5–1.2 m coastal subsidence (peak), scaled
  // into exaggerated scene units for visibility.
  const uplift = 3.0 * slip;
  const sub = -1.05 * slip;
  return (
    uplift * Math.exp(-((x - 2) ** 2) / (2 * 5.5 * 5.5)) +
    sub * Math.exp(-((x + 9) ** 2) / (2 * 7 * 7))
  );
}

// How much of the displacement has arrived at position x,
// given the current up-dip rupture front position xFront.
export function frontFactor(x, xFront) {
  return 1 - smoothstep(xFront - 2.5, xFront + 0.5, x);
}

// Tsunami surface elevation (illustrative, vertically exaggerated).
//
// ONE continuous story: at tau = 0 the water surface IS the static bump
// left by the seafloor uplift (exactly what the rupture stage left
// behind), then that bump peels off into a wave train that marches
// landward, growing as it shoals toward the coast, while a smaller wave
// races out to the deep ocean past the DART buoy.
export function waveElev(x, z, tau, slip) {
  // The static bump the rupture ended with (matches the rupture stage's
  // final water surface, so there is never a jump between the stages).
  const staticBump = seafloorDisp(x, slip) * frontFactor(x, 3);
  if (tau <= 0) return staticBump;

  const blend = smoothstep(0, 25, tau); // bump -> traveling wave, smoothly

  // Landward-moving crest: starts at the trench bump (x=2), reaches the
  // coast (x=-25) at tau ~ 135 s, growing (shoaling) on the way.
  const xc = 2 - 0.2 * tau;
  const prog = Math.min(1, Math.max(0, (2 - xc) / 27));
  const A = (1.6 + 2.4 * Math.pow(prog, 1.5)) * slip;
  const sig = 11 - 5 * prog;

  let e = A * Math.exp(-((x - xc) ** 2) / (2 * sig * sig));
  // Leading trough ahead of the crest (the classic drawdown at the shore).
  e += -0.45 * A * Math.exp(-((x - (xc - 2.0 * sig)) ** 2) / (2 * (0.8 * sig) ** 2));
  // Trailing crest behind it (a real tsunami is a wave train).
  e += 0.5 * A * Math.exp(-((x - (xc + 2.4 * sig)) ** 2) / (2 * sig * sig));
  // Smaller wave racing out to the deep ocean (past the DART buoy).
  const xo = 6 + 0.25 * tau;
  e += 0.6 * slip * Math.exp(-((x - xo) ** 2) / (2 * 18 * 18));

  const zmod = 0.9 + 0.1 * Math.cos(z / 7);
  return (1 - blend) * staticBump + blend * e * zmod;
}
