# CHECKPOINT — Tōhoku-Oki 3D Simulation

## Completed features

- Three.js + Vite + vanilla JavaScript project (TypeScript starter files removed).
- Geological cross-section: Pacific Plate (slab + oceanic crust), overriding Okhotsk Plate
  (continental crust), mantle wedge, asthenosphere, Japan Trench, ocean water, coastal city.
- Megathrust fault ribbon with vertex-colored rupture glow, locked-zone strain springs,
  convergence arrows, hypocenter marker, seismic wave rings + underground shell, DART buoy,
  coastal tide-gauge markers (Miyako, Ishinomaki-Ayukawa, Soma) with measured values.
- Three stages on one scrubbable timeline: Locked → Rupture → Tsunami (with coastal flooding).
- Camera presets (Overview, Deep ocean, Coast, Cross-section), reset button, orbit/pan/zoom.
- Interface: play/pause/restart, timeline slider, speed control, stage chips, layer toggles
  (water, slab, overriding plate, wedge, asthenosphere, fault, labels, seismic waves),
  hypothetical smaller-slip scenario (clearly labeled).
- Clickable structures and labels open educational info panels.
- Sources & Evidence panel with [measured] / [estimate] / [simulation] legend.
- Optional 2-question knowledge check with feedback; help panel.
- Responsive mobile layout; production build passes (`vite build`, 622 kB JS / 159 kB gzip).

## In-progress work

- Manual verification of all interactions in the live preview.

## Known bugs / problems

- None known. Timeline scrubbing is deterministic: every frame rebuilds scene state from t
  (resetPlates for the locked stage, propagating rupture front, then tsunami waves).

## Next steps

- Manual preview testing of every control (camera, timeline, toggles, panels).
- Deploy `dist/` to GitHub Pages and verify the public URL.

## Architectural decisions

- Plain JS modules: scene.js (camera/lights/controls), geology.js (geometry),
  deform.js (shared displacement/wave math), earthquake.js (rupture + plate reset),
  tsunami.js (waves + flooding), interface.js (HTML UI), info.js (educational copy),
  labels.js (canvas-sprite labels), config.js (all tunable parameters — swap here to
  adapt to another subduction zone).
- No database; all state is in-memory by design.
- Every number tagged [measured] / [estimate] / [simulation]; unverifiable values omitted.
- Verified data used: Mw 9.1 (USGS), M 9.0 (JMA); hypocenter ~30 km deep, ~130 km east of
  Sendai; tide-gauge maxima Soma 9.3 m, Miyako 8.5 m, Ofunato 8.0 m, Ishinomaki-Ayukawa
  7.6 m (JMA via NOAA/NGDC); max run-up 38.9 m at Aneyoshi near Miyako (2011 field survey);
  Sendai Plain flooding up to ~5 km inland.
