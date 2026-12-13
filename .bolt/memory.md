# Project memory

## Product intent & audience

- Three.js educational simulation of the 2011 Tōhoku earthquake/tsunami at the Japan Trench; student ESS science project ("modelv3", on GitHub). Rubric: labeled connected parts, evidence-accuracy, self-guided communication, general applicability.
- Must show **before/during/after** and both **observable** (trench, seafloor, tsunami, coastal effects) and **unobservable** (slab, mantle wedge, melt zone, JFAST clay, megathrust stress) features, labeled as such.
- Kahoot/slideshow handled separately by user; 3D model is a self-contained interactive class demo. "Compare zones" mode satisfies the "widely applicable" rubric row.
- **Rehaul complete (green flag received and executed)**: geometry bugs fixed, verified geophysical parameters integrated, Systems panel and Global Comparison panel added. Build passes; awaiting user's visual QA of results.

## Brand personality & voice

- Scientific, credible, honest about simulation limits; interactive education over pure animation. Data tags: measured / estimated / illustrative; new visuals labeled "illustrative."

## Visual design & UX direction

- Sophisticated scientific visualization: depth grading, ocean transparency, refined materials/lighting, professional annotations.
- Geometry fixes landed: single ocean surface (z-fighting resolved), one continuous slab (hollow gap/detached segment removed), "sonic ring" coils deleted, volcanic arc repositioned onto land surface above the melt zone with connected conduit.
- New visuals: dark highlighted **JFAST clay layer** (<5 m smectite-rich pelagic clay) along shallow fault; "JFAST drill site" marker near trench; "Fault zone (JFAST)" camera preset; clay visibility tied to tsunami stage in main.js.
- Elastic-rebound animation: Before stage — coast sags, inland bulges up; During stage — margin snaps eastward, trench seafloor up 7–10 m, coastline drops 0.5–1.2 m. Stress-buildup indicator added during locked stage.
- Verified parameters throughout labels/readouts/vectors: 8.3–8.5 cm/yr convergence, ~130 Myr plate, trench 8 km deep, 24–32 km hypocenter, 450–500 × 150–200 km rupture, 50–70+ m shallow slip, 38–40.5 m Miyako run-up, no eruptions note.
- New panels: **Systems** (inputs / multi-scale internal interactions / outputs) and **Compare zones** (Cascadia: younger warmer Juan de Fuca crust, sandy Columbia sediments, 1700 ghost forests; Sumatra 2004: ~1300 km oblique rupture vs compact high-slip Tōhoku). Knowledge check gained 4 questions; Sources panel extended.
- Stack: Three.js, Vite, vanilla ES modules, OrbitControls, modular architecture. No React.

## Decisions, constraints & rationale

- Credit-budget constraint: every phase must end runnable/exportable; keep `OPEN-ME.html` fallback (outdated). Volcano fix lives in `subduction.js`; clay/drill visibility wired via `main.js` stage logic.
- Preserved: modular scene/geology/earthquake/tsunami/interface/info/labels/config structure, scrubbable deterministic timeline, layer toggles, camera presets, cited Sources panel.
- `CHECKPOINT.md` updated with new manual test steps (no in-environment browser); run-up figure and scenario label updated in UI template.

## Open questions & assumptions

- Rendering never verified in-environment; user must run updated checkpoint tests — especially that the clay ribbon stays attached to the fault during rupture animation.
- Assumption: continuous-slab rebuild and single ocean fully resolved flicker/hollow-plate issues; confirm after user QA.
- Open: scope of further accessibility/polish pass; README update; any further timing tweaks for the general "Explore subduction" comparison behavior beyond the shipped Compare panel.