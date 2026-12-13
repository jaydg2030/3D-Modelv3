# Project memory

## Product intent & audience

- Three.js educational simulation of the 2011 Tōhoku earthquake/tsunami at the Japan Trench; student science project ("modelv3", on GitHub).
- Goal: polished, scientifically accurate professional-grade educational experience with honesty labeling (measured vs. estimated vs. illustrative) — no invented measurements.
- Audience: students; a separate "Explore subduction" general learning mode planned for generalization to other subduction zones.

## Brand personality & voice

- Scientific, credible, honest about simulation limits; educational and interactive rather than purely animated.

## Visual design & UX direction

- Sophisticated scientific visualization, not a basic diagram: depth grading, atmospheric depth, ocean transparency, refined materials/lighting, professional annotations.
- New subduction visuals (implemented): glowing volcanic arc crater fed by a magma conduit from a mantle-wedge melt zone; blue droplets rising off the sinking slab illustrating dehydration; earthquake dots along the slab color-coded yellow→orange→red (shallow→deep) with click-to-explain.
- All new visuals labeled "illustrative" in the UI.
- Stack (preserve): Three.js, Vite, vanilla ES modules, OrbitControls, existing modular architecture. No React / no stack replacement.

## Decisions, constraints & rationale

- Phased workflow: audit → plan → user approval → edit. **Plan approved; implementation begun.**
- Credit-budget constraint: every phase must end in a working, runnable state with no unfinished code, exportable/downloadable; prioritize high-value science work over polish if credits run low. Keep/refresh `OPEN-ME.html` single-file no-server fallback export (now outdated — needs refresh with new features).
- Loading bug fixed: `index.html` pointed at `/src/main.js` but modules live in project root; production build passes and model loads.
- Implemented (behind "Show subduction processes" left-panel toggle): volcanic arc + magma conduit + melt zone, slab-dehydration droplets, depth-pattern earthquakes, click explanations, quiz grown from 2 to 5 questions. UI wiring fixed after an edit briefly dropped the Seismic waves checkbox / left a stray "x".
- Keep: modular scene/geology/earthquake/tsunami/interface/info/labels/config structure, scrubbable deterministic timeline, layer toggles, camera presets, cited Sources panel, honest data-source tags.
- `CHECKPOINT.md` created to list manual browser test steps (no in-environment browser).

## Open questions & assumptions

- Rendering not visually verified — code builds and compiles cleanly, but user has not confirmed the preview works; manual QA per `CHECKPOINT.md` pending.
- Remaining optional work: visual/lighting polish pass, refresh `OPEN-ME.html` with new features, update README, "Explore subduction" general mode, accessibility pass.