# Project memory

## Product intent & audience

- Three.js educational simulation of the 2011 Tōhoku earthquake/tsunami at the Japan Trench; student ESS science project ("modelv3", on GitHub). Rubric: labeled connected parts, evidence-accuracy, self-guided communication, general applicability.
- Must show **before/during/after** and both **observable** (trench, seafloor, tsunami, coastal effects) and **unobservable** (slab, mantle wedge, melt zone, JFAST clay, megathrust stress) features, labeled as such.
- Kahoot/slideshow handled separately by user; 3D model is a self-contained interactive class demo. "Compare zones" mode satisfies the "widely applicable" rubric row.
- Post-rehaul, user QA surfaced major readability/timing bugs (black subducting plate, abrupt stage jumps, flicker, tsunami physics, confusing JFAST). A fix pass landed; awaiting user re-QA of the full 0:00–12:00 timeline, especially 2:59–3:10 and 5:39–6:30.

## Brand personality & voice

- Scientific, credible, honest about simulation limits; interactive education over pure animation. Data tags: measured / estimated / illustrative.

## Visual design & UX direction

- Sophisticated scientific visualization: depth grading, ocean transparency, refined materials/lighting, professional annotations.
- Geometry fixes (landed earlier): single ocean surface, one continuous slab, volcanic arc repositioned onto land above melt zone with connected conduit.
- Readability fix pass: subducting plate + basalt cap rendered near-black under the overriding plate (shadowed) — fixed with brighter colors plus soft self-glow so buried rock stays readable.
- Continuity-of-motion principles established: no all-at-once stage switches. (a) Elastic-rebound strain (coast sag, inland bulge) now releases *gradually* as the rupture front sweeps; rupture front starts at model edge, seafloor motion ramps in. (b) The 5:39 stage switch now blends the water bump into the traveling wave (~25 s) instead of swapping it for a zero-height wave; wave then marches landward, growing as it shoals.
- Tsunami flooding re-timed: flood sheet previously raced over the city ~2 min before the wave crest; now flooding begins only at landfall and pushes inland.
- Anti-flicker: crust cap now rides the slab exactly (was deforming independently and strobing against it during rupture).
- JFAST clay: previously a near-black ribbon co-located with the fault ribbon (depth-check off) causing flicker. Now a bright **gold** band, visibly offset parallel to the shallow fault, with marker explaining the drill story (850 m core → smectite-rich clay). Gold = weak clay; green→orange fault = locked then ruptured.
- Underwater plate-motion arrows were light-blue and read as "water on water" sliding down the slab slope — recolored amber/orange with a label ("Orange arrows: plate motion, 8.3–8.5 cm/yr").
- Mantle geometry confirmed accurate: thin wedge near trench, very thick mantle below overriding plate.
- Verified parameters in labels/readouts: 8.3–8.5 cm/yr convergence, ~130 Myr plate, trench 8 km deep, 24–32 km hypocenter, 450–500 × 150–200 km rupture, 50–70+ m shallow slip, 38–40.5 m Miyako run-up, no-eruptions note.
- Panels: Systems (inputs/interactions/outputs), Compare zones (Cascadia vs Sumatra 2004), 4-question knowledge check, cited Sources panel.
- Stack: Three.js, Vite, vanilla ES modules, OrbitControls, modular architecture. No React.

## Decisions, constraints & rationale

- Credit-budget constraint: every phase must end runnable/exportable; keep `OPEN-ME.html` fallback (outdated). Volcano fix in `subduction.js`; clay/drill visibility wired via `main.js` stage logic; crust-surface map registered in `geology.js` so the cap tracks the slab.
- Preserved: modular scene/geology/earthquake/tsunami/interface/info/labels/config structure, scrubbable deterministic timeline, layer toggles, camera presets, cited Sources panel.
- `CHECKPOINT.md` holds manual test steps (no in-environment browser); run-up figure and scenario label updated in UI template.

## Open questions & assumptions

- Fix pass never visually verified in-environment; user must re-run checkpoint tests. Key checks: clay ribbon stays attached/visible through rupture; transitions at 2:59–3:10 and 5:39–6:30 read as continuous; no flicker between crust cap and slab; tsunami wave and flooding are synchronized.
- Assumption: self-glow + brighter colors fully resolve the black-plate issue; bump-to-wave blend reads naturally.
- Open: scope of further accessibility/polish pass; README update; any further timing tweaks for the "Explore subduction" comparison behavior.