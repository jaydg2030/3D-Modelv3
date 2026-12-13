# Project memory

## Product intent & audience

- Three.js educational simulation of the 2011 Tōhoku earthquake/tsunami at the Japan Trench; student science project ("modelv3", on GitHub).
- Assignment: plan/build/revise a model for ESS class — phenomenon: **ocean trenches/subduction at a convergent boundary**, leading to megathrust earthquakes and tsunamis. Rubric rewards: labeled connected parts, evidence-accuracy, clear self-guided communication, general applicability (extension to other subduction zones).
- Must show **before/during/after** conditions and both **observable** (trench, seafloor, tsunami, coastal effects) and **unobservable** (slab, mantle wedge, melt zone, conduit, megathrust stress) features, labeled as such.
- Kahoot and slideshow are being made **separately by the user**; the 3D model must be a self-contained interactive demo classmates can drive.
- Separate "Explore subduction" general mode planned to satisfy the "widely applicable" rubric row.

## Brand personality & voice

- Scientific, credible, honest about simulation limits; educational and interactive rather than purely animated.

## Visual design & UX direction

- Sophisticated scientific visualization: depth grading, atmospheric depth, ocean transparency, refined materials/lighting, professional annotations; all new visuals labeled "illustrative"; honest measured/estimated/illustrative data tags.
- User-reported visual bugs (to fix in rehaul; not yet green-lit):
  - Z-fighting flicker from **two overlapping water meshes** — must be exactly one ocean surface.
  - Three stray "sonic rings" artifacts mid-diagram — remove or repurpose meaningfully.
  - No visible pre-tsunami subduction of oceanic crust — slab must visibly attach at the trench and slide under continuously.
  - Hollow gap under the Okhotsk plate beneath Japan; a misplaced detached slab segment (~1/8 model length off) — slab should be one continuous geometry.
  - Volcanic arc/magma conduit exists in code but doesn't visually connect to the slab — arc must sit directly above the melt zone fed by the conduit.
- Stack (preserve): Three.js, Vite, vanilla ES modules, OrbitControls, modular architecture. No React.

## Decisions, constraints & rationale

- Phased workflow: audit → plan → user approval → edit. Earlier plan was implemented, but user found major visual bugs; **awaiting explicit green flag before the rehaul**.
- Credit-budget constraint: every phase must end in a working, runnable, exportable state; prioritize high-value science work over polish. Keep/refresh `OPEN-ME.html` single-file fallback export (outdated).
- Keep: modular scene/geology/earthquake/tsunami/interface/info/labels/config structure, scrubbable deterministic timeline, layer toggles, camera presets, cited Sources panel.
- Loading bug fixed: `index.html` now points to correct root-level modules; production build passes.
- `CHECKPOINT.md` lists manual browser test steps (no in-environment browser).
- Rehaul sequence on green flag: fix geometry bugs (single ocean, continuous slab, remove rings, wire arc to slab) → restructure before/during/after timeline.

## Open questions & assumptions

- Rendering never visually verified in-environment; user's bug report is the first real visual QA — expect more issues after fixes.
- Assumption: removing the duplicate water mesh and rebuilding the slab as continuous geometry resolves the flicker/hollow-plate issues; needs user confirmation after fix.
- Open: whether the "sonic rings" should be removed or repurposed; scope of accessibility/polish pass; README update; general "Explore subduction" mode timing.