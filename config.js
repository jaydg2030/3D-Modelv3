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
  bg: 0x0b1526,
  oceanWater: 0x1f6fae,
  oceanicCrust: 0x3f9d63,
  slab: 0x5c6e46,
  contCrust: 0xc9a86a,
  wedge: 0xb0562e,
  asth: 0x7a3b22,
};

// ---- Scene extents ----
export const Z_HALF = 28; // along-strike half-width of the model

// Top surface of the Pacific plate (slab), from the deep ocean (x=62)
// bending down at the trench (x=0) and diving beneath Japan.
export const SLAB_TOP_PTS = [
  [62, -5.0], [44, -5.1], [30, -5.4], [18, -6.2], [9, -7.2], [3, -8.0],
  [0, -8.4], [-4, -9.3], [-8, -10.7], [-12, -12.6], [-16, -15.2],
  [-20, -18.2], [-24, -21.4], [-28, -24.6], [-32, -27.8], [-35, -30.2],
];
export const SLAB_THICK = 7;

// ---- Camera presets (position + look-at target) ----
export const VIEWS = {
  overview: { pos: [34, 38, 132], look: [4, -15, 0], label: 'Overview' },
  deepocean: { pos: [42, 12, 46], look: [32, -6, 0], label: 'Deep ocean' },
  coast: { pos: [4, 9, 30], look: [-10, 0.5, 0], label: 'Coast' },
  section: { pos: [0, -16, 96], look: [0, -16, 0], label: 'Cross-section' },
};

// ---- Verified / cited facts shown in the UI ----
export const FACTS = {
  magnitudeUSGS: 'Mw 9.1 (USGS, measured with seismometers)',
  magnitudeJMA: 'M 9.0 (JMA, measured)',
  hypocenter: 'about 30 km deep and roughly 130 km east of Sendai (USGS, measured)',
  convergence: 'about 8–9 cm per year (published estimate — a long-term average from GPS and plate-motion models, NOT the speed of the earthquake)',
  rupture: 'roughly 300–500 km long and 150–200 km wide, lasting about 3 minutes (published estimates)',
  slip: 'up to about 50 m of slip near the trench (published estimates from seafloor geodesy and modeling)',
  subsidence: 'up to about 1 m of coastal sinking (measured by GPS)',
  tideGauges: 'maximum tide-gauge wave heights: Soma 9.3 m, Miyako 8.5 m, Ofunato 8.0 m, Ishinomaki-Ayukawa 7.6 m (measured, JMA/NOAA-NGDC — these are tide-gauge readings, not run-up)',
  runupMax: 'maximum run-up 38.9 m at Aneyoshi, near Miyako (measured in the 2011 post-tsunami field survey — height above sea level, not a tide-gauge reading)',
  inundation: 'flooding on the Sendai Plain reached up to about 5 km inland (measured, field survey)',
};
