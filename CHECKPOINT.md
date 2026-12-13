# CHECKPOINT — Tōhoku-Oki 3D Simulation

## Completed features

- Three.js + Vite + vanilla JavaScript project. All modules live in the project root;
  index.html loads /main.js (the earlier /src/main.js path bug is fixed).
- Geological cross-section: Pacific Plate (slab + oceanic crust), overriding Okhotsk Plate
  (continental crust), mantle wedge, asthenosphere, Japan Trench, ocean water, coastal city.
- Megathrust fault ribbon with vertex-colored rupture glow, locked-zone strain springs,
  convergence arrows, hypocenter marker, seismic wave rings + underground shell, DART buoy,
  coastal tide-gauge markers (Miyako, Ishinomaki-Ayukawa, Soma) with measured values.
- Three stages on one scrubbable timeline: Locked → Rupture → Tsunami (with coastal flooding).
- NEW — Subduction processes layer (subduction.js, toggle in left panel):
  volcanic arc cone + crater glow, magma conduit, mantle-wedge melt blob, rising
  dehydration droplets off the deep slab, and an illustrative earthquake depth pattern
  (shallow near trench → deep inland, color-coded). All labeled illustrative.
- NEW — Info entries for the melt zone, volcanic arc, and depth pattern; quiz expanded
  from 2 to 5 questions (adds depth distribution, dehydration/melting, arc location).
- Camera presets (Overview, Deep ocean, Coast, Cross-section), reset button, orbit/pan/zoom.
- Interface: play/pause/restart, timeline slider, speed control, stage chips, layer toggles,
  subduction-process toggle, hypothetical smaller-slip scenario (clearly labeled).
- Clickable structures and labels open educational info panels; Sources panel with
  [measured] / [estimate] / [simulation] legend; help panel; responsive mobile layout.

## Verified

- Production build passes (vite build, ~628 kB JS / 161 kB gzip).
- Node syntax check passes on every edited module.
- Manual browser interaction testing still outstanding (no browser in this environment).

## Known bugs / problems

- None known. Timeline scrubbing remains deterministic (state rebuilt from t every frame).

## Next steps (if resuming)

- Manual preview pass: orbit/zoom, timeline both directions, all layer + subduction toggles,
  quiz flow, mobile layout.
- Optional polish: visual/lighting pass (depth-graded materials, better ocean), refresh
  OPEN-ME.html single-file export, README update for the new subduction mode.

## Architectural decisions

- Plain JS modules: scene.js (camera/lights/controls), geology.js (geometry),
  subduction.js (new general subduction-process visuals), deform.js (shared
  displacement/wave math), interp.js (shared 1-D interpolation, used by geology paths via
  earthquake.js and subduction.js), earthquake.js, tsunami.js, interface.js (HTML UI),
  info.js (educational copy), labels.js (canvas-sprite labels), config.js (tunables).
- No database; all state is in-memory by design.
- Every number tagged [measured] / [estimate] / [simulation]; unverifiable values omitted.
