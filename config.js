// Central configuration for the Tōhoku-Oki 3D simulation.
// All 3D dimensions are simplified, illustrative cross-section units
// (1 unit is roughly 1 km horizontally, but the vertical scale is exaggerated
// so students can actually see the features).

// ---- Timeline (simulation seconds; scrubbing maps 0..DUR) ----
export const TL = {
  LOCK_END: 180, // locked / strain-accumulation stage
  RUPTURE_END: 340, // rupture + seismic waves stage (~3 min of real rupture, stretched for clarity)
  DUR: 720, // total timeline; tsunami runs until the end
  RUPTURE_SPAN: 160, // seconds the rupture front takes to cross the fault
};

// ---- Palette (no purple; professional blues/greens/earth tones) ----
export const COL = {
  bg: 0x0b1626,
  oceanWater: 0x2274a8,
  oceanicCrust: 0x4a8a60,
  slab: 0x5f6b45,
  contCrust: 0xc9a86a,
  wedge: 0xb0562e,
  asth: 0x7a3b22,
  clay: 0x2e2620,
};

// ---- Scene extents ----
export const Z_HALF = 28; // along-strike half-width of the model

// Top surface of the Pacific plate (slab), from the deep ocean (x=72)
// bending down at the trench (x=0) and diving beneath Japan as ONE
// continuous plate out to x=-64. The plate never stops or detaches.
export const SLAB_TOP_PTS = [
  [-64, -49.4], [-59, -46.4], [-55, -44.0], [-47, -39.2], [-41, -35.2],
  [-35, -30.2], [-32, -27.8], [-28, -24.6], [-24, -21.4], [-20, -18.2],
  [-16, -15.2], [-12, -12.6], [-8, -10.7], [-4, -9.3], [0, -8.4],
  [3, -8.0], [9, -7.2], [18, -6.2], [30, -5.4], [44, -5.1], [62, -5.0], [72, -4.9],
].map(([x, y]) => [x, y]);

// Top surface of the overriding Okhotsk plate, from the back of the model
// (x=-64) to the trench (x=0), where it meets the slab.
export const OVP_TOP = [
  [-64, 1.85], [-52, 1.6], [-46, 1.4], [-40, 1.1], [-34, 0.7], [-28, 0.35],
  [-24, 0.15], [-20, 0.0], [-16, -1.2], [-12, -2.7], [-8, -4.5], [-4, -6.5],
  [-2, -7.6], [0, -8.4],
];

// ---- Camera presets (position + look-at target) ----
export const VIEWS = {
  overview: { pos: [34, 38, 132], look: [4, -15, 0], label: 'Overview' },
  deepocean: { pos: [42, 12, 46], look: [32, -6, 0], label: 'Deep ocean' },
  coast: { pos: [4, 9, 30], look: [-10, 0.5, 0], label: 'Coast' },
  section: { pos: [0, -18, 96], look: [0, -18, 0], label: 'Cross-section' },
  faultzone: { pos: [8, -14, 42], look: [-6, -12, 0], label: 'Fault zone (JFAST)' },
};

// ---- Verified / cited facts shown in the UI ----
// Every entry is tagged [measured], [estimate], or [simulation].
export const FACTS = {
  magnitudeUSGS: 'Mw 9.1 (USGS, measured with seismometers)',
  magnitudeJMA: 'M 9.0 (JMA, measured)',
  plates: 'The ~130-million-year-old oceanic Pacific Plate subducts westward beneath the continental Okhotsk Plate (northern Honshu, Japan) [measured/estimate]',
  convergence: '8.3–8.5 cm per year (published plate-motion estimate from GPS and seafloor geodesy — NOT the speed of the earthquake)',
  trenchDepth: 'about 8,000 m deep at its maximum (measured by seafloor mapping)',
  trenchDist: '130–200 km east of Honshu (measured)',
  trenchDip: 'the plate interface dips gently at 10°–15° near the trench, then steepens with depth (measured/estimated from seismic imaging)',
  hypocenter: 'rupture started 70–130 km east of the Oshika Peninsula at 24–32 km depth (USGS: ~29 km; JMA: ~24 km — measured)',
  rupture: '450–500 km long (N–S) × 150–200 km wide (E–W); shaking in Honshu lasted up to ~6 minutes (measured)',
  slip: '50 to 70+ meters of slip right at the shallow seafloor — the rupture reached the trench axis instead of stopping 10–15 km below the seafloor like most quakes (measured by seafloor geodesy and differential bathymetry)',
  uplift: 'seafloor near the trench thrust up 7–10 m vertically and shifted about 50 m eastward (measured by differential seafloor surveys)',
  subsidence: 'the northeast Honshu coastline dropped 0.5–1.2 m and shifted east 4–5 m (measured by GPS)',
  strainBuildup: 'elastic strain had been building for roughly 500–1,000 years since the 869 Jōgan earthquake (published estimate from tsunami deposits)',
  tideGauges: 'maximum tide-gauge wave heights: Soma 9.3 m, Miyako 8.5 m, Ofunato 8.0 m, Ishinomaki-Ayukawa 7.6 m (measured, JMA/NOAA-NGDC — these are tide-gauge readings, not run-up)',
  runupMax: 'maximum run-up 38–40.5 m at Miyako, Iwate Prefecture — amplified by shoaling and by Sanriku\u2019s narrow ria bays (measured in the 2011 post-tsunami field survey)',
  inundation: 'flooding on the Sendai Plain reached up to about 5 km inland (measured, field survey)',
  jfast: 'the 2012 JFAST ocean drilling expedition cored the fault 850 m below the 7 km-deep seafloor and found a layer less than 5 m thick of weak, smectite-rich pelagic clay along the shallow plate interface (measured, scientific drilling)',
  thermalPressurization: 'sudden seismic friction heated trapped pore water inside the clay, dropping the fault\u2019s friction to near zero so it slid effortlessly all the way to the trench (published scientific interpretation of JFAST core data)',
  seismogenic: '0–50 km deep: cold, brittle rock that locks and fractures — this shallow seismogenic zone generates megathrust earthquakes and tsunamis',
  mantleWedge: '80–150 km deep: heat and pressure squeeze water out of minerals in the sinking plate into the hot mantle wedge, lowering the melting point of peridotite (flux melting) and feeding Japan\u2019s inland volcanic arc (e.g., Mt. Zao, Mt. Bandai)',
  noEruption: 'because dehydration and melting happen deep (80–150 km) and far inland, the 2011 earthquake did NOT trigger any volcanic eruptions (measured: no eruption followed the quake)',
};

// ---- Global subduction-zone comparison (for the "Apply to other situations" tab) ----
export const COMPARE = {
  japan: {
    name: 'Japan Trench (2011 Tōhoku)',
    mech: '130-Myr-old Pacific Plate dives beneath the Okhotsk Plate at 8.3–8.5 cm/yr. Centuries of locking, then elastic rebound: 50–70+ m of shallow slip reached the trench.',
    diff: 'Thin (<5 m) smectite-rich pelagic clay on the interface let thermal pressurization drop friction to near zero — enabling the extreme shallow slip.',
  },
  cascadia: {
    name: 'Cascadia (Pacific Northwest, USA/Canada)',
    mech: 'SAME mechanism: the Juan de Fuca Plate subducts beneath the North American Plate at a locked trench — identical elastic rebound, coastal subsidence, and tsunami cycles. The 1700 Mw ~9.0 earthquake left "ghost forests" of drowned trees along the coast.',
    diff: 'Subducts YOUNGER, WARMER crust (~4 cm/yr) beneath a much thicker layer of sandy continental sediments (washed off the Columbia River) rather than thin pelagic clay.',
  },
  sumatra: {
    name: 'Sumatra–Andaman (2004, Indian Ocean, Mw 9.1–9.3)',
    mech: 'SAME mechanism: the Indo-Australian Plate subducts beneath the Burma Microplate at the Sunda Trench — massive shallow seafloor uplift launched a trans-oceanic tsunami.',
    diff: 'Ruptured a much LONGER fault (~1,300 km) at an oblique angle with ~15–20 m of slip, whereas Tōhoku ruptured a more compact zone (~450–500 km) with far higher concentrated slip (50–70+ m).',
  },
};