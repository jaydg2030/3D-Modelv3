# Project memory

## Product intent & audience

- Three.js educational simulation of the 2011 Tōhoku earthquake/tsunami at the Japan Trench; student ESS science project ("modelv3", on GitHub). Rubric: labeled connected parts, evidence-accuracy, self-guided communication, general applicability.
- Must show **before/during/after** and both **observable** (trench, seafloor, tsunami, coastal effects) and **unobservable** (slab, mantle wedge, melt zone, megathrust stress) features.
- Kahoot/slideshow handled separately; 3D model is a self-contained interactive class demo. "Compare zones" mode satisfies the "widely applicable" rubric row.
- **JFAST / pelagic clay content fully removed**; the drill story survives only as a short paragraph in the Sources panel. Quiz question, layer toggle, label, and 3D geometry all removed.
- **Ocean rebuilt as a single surface sheet** (no underside/body): water physically cannot appear beneath the seafloor; the surface simply deforms with the seabed during rupture.
- **Locked-stage buildup rebuilt**: no down-angling of the Okhotsk plate. Plates keep converging (orange arrows run through the whole stage), the fault stays stuck, and land over the locked fault **bows upward** storing elastic strain over ~500–1,000 years. A thin orange **strain meter** above the coast rises during "Before" and falls as the rupture releases strain.
- **Rupture → tsunami chain**: strain release is gradual with the rupture front; seafloor snaps up at the trench and that uplift flows smoothly into the traveling tsunami wave with no jump.
- **Timeline lives in a top bar** as one "Simulation time" slider with colored Before/During/After zones. Per a multi-prompt plan, prompt 1 completed: the stage buttons and description box were removed and replaced by small **clickable timestamps along the slider** (zone start times, e.g. 0:00, 3:00, 5:40, end); each timestamp highlights to show the current stage and jumps to that stage when clicked.

## Brand personality & voice

- Scientific, credible, honest about simulation limits; interactive education over pure animation. Data tags: measured / estimated / illustrative.
- User repeatedly confused by abstract/nuanced or physically-nonsensical-looking visuals — favor clear, legible, literal, physically plausible visualization over completeness.

## Visual design & UX direction

- Sophisticated scientific visualization: depth grading, ocean transparency, refined materials/lighting, professional annotations.
- Geometry: ocean is a **single displaced grid sheet with no bottom face**; one continuous slab; volcanic arc on land above melt zone with connected conduit.
- **Labels must always render on top of rock/water.** Keep this invariant.
- Continuity of motion: no all-at-once stage switches; rupture bump blends into traveling wave (~25 s).
- Underwater plate-motion arrows are amber/orange (not blue) with explanatory label ("plate motion, 8.3–8.5 cm/yr"); they run in every stage.
- Avoid: near-black buried rock (use brighter colors + soft self-glow); large saturated bands occluding labels; blue arrows reading as water; any water geometry that can end up under the seafloor.
- Verified parameters in labels/readouts: 8.3–8.5 cm/yr convergence, ~130 Myr plate, trench 8 km deep, 24–32 km hypocenter, 450–500 × 150–200 km rupture, 50–70+ m shallow slip, 38–40.5 m Miyako run-up, no-eruptions note, 500–1,000 years of strain accumulation.
- Panels: Systems (inputs/interactions/outputs), Compare zones (Cascadia vs Sumatra 2004), 4-question knowledge check, cited Sources panel.
- Stack: Three.js, Vite, vanilla ES modules, OrbitControls, modular architecture. No React.

## Decisions, constraints & rationale

- Credit-budget constraint: every phase must end runnable/exportable; keep `OPEN-ME.html` fallback (outdated, untouched).
- Ocean rebuild: replaced block/thin-block water body in `geology.js` with a pure surface sheet; the water deformation map is built **directly from the plane's own vertices** (generic surface-matcher requires exact coordinate matches, which a new plane grid won't produce — would freeze the tsunami).
- Buildup rebuild lives with strain meter wired into locked/rupture stages and `main.js` (arrows animated in all stages).
- Timeline refactor spans `interface.js` + CSS. Prompt 1 (done, build passing): removed stage buttons and `#stage-desc-top` description box and their styles; added timestamp row along the slider with click-to-jump and active-stage highlighting.
- Known prior bug fixed along the way: `frontFactor` was missing from `earthquake.js` imports.
- Preserved: modular scene/geology/earthquake/tsunami/interface/info/labels/config structure, scrubbable deterministic timeline, layer toggles, camera presets, cited Sources panel.
- `CHECKPOINT.md` holds manual test steps (no in-environment browser).

## Open questions & assumptions

- Prompt 1 (top bar) awaits user visual confirmation via scrubbing.
- Still pending in the plan: **prompt 2 — rebuild Before-stage physics**; user will send "do prompt 2".
- Earlier rebuild (surface-sheet ocean, bulge buildup, strain meter) not yet fully visually verified. Key checks: Before stage reads as "land rising" (not plate angling down); no water under the seafloor during rupture; bump-to-wave transition continuous; slider zones match stage boundaries; labels legible everywhere; no leftover clay artifacts.
- Assumption: removing/simplifying nuanced features and favoring literal physics improves clarity for this audience without hurting the rubric (evidence still covered via Sources panel).
- Open: scope of further accessibility/polish pass; README update; Explore-subduction comparison behavior tweaks.