// Shared deformation math used by both the earthquake and tsunami modules.
// Everything here is a simplified, illustrative model scaled for visibility.

export function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

// Permanent vertical seafloor displacement after full rupture:
// uplift near the trench, subsidence near the coast (the "elastic rebound" bulge).
// Also returns horizontal (eastward, +x) motion: trench-ward seafloor lurched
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
// tau = seconds since the rupture finished.
// The seafloor bump does not vanish — it KEEPS moving as one wave train:
// the crest starts at the trench and marches landward the whole time,
// growing (shoaling) as the water gets shallower toward the coast.
export function waveElev(x, z, tau, slip) {
  if (tau <= 0) return 0;
  // Crest moves landward at a steady pace, starting AT the trench bump (x=2).
  const xc = 2 - 0.28 * tau;
  // Shoaling: amplitude grows as the crest nears the coast (x=0).
  const prog = Math.min(1, Math.max(0, (4 - xc) / 40));
  const A = (0.9 + 2.2 * Math.pow(prog, 1.4)) * slip;
  const sig = 8.5 - 4.5 * prog;

  let e = A * Math.exp(-((x - xc) ** 2) / (2 * sig * sig));
  // Leading trough (drawdown arrives at the coast first).
  e += -0.45 * A * Math.exp(-((x - (xc - 2.2 * sig)) ** 2) / (2 * (0.8 * sig) ** 2));
  // Trailing crest.
  e += 0.5 * A * Math.exp(-((x - (xc + 2.6 * sig)) ** 2) / (2 * sig * sig));
  // Smaller wave racing out to the deep ocean (past the DART buoy).
  const x2 = 8 + 0.16 * tau;
  e += 0.5 * slip * Math.exp(-((x - x2) ** 2) / (2 * 36));
  e += -0.28 * slip * Math.exp(-((x - (x2 + 13)) ** 2) / (2 * 30));

  const zmod = 0.9 + 0.1 * Math.cos(z / 7);
  return e * zmod;
}
