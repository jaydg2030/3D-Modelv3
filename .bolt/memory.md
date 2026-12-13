# Project memory

## Product intent & audience

- Three.js educational simulation of the 2011 Tōhoku earthquake/tsunami at the Japan Trench; student ESS science project ("modelv3", on GitHub). Rubric: labeled connected parts, evidence-accuracy, self-guided communication, general applicability.
- Must show **before/during/after** and both **observable** (trench, seafloor, tsunami, coastal effects) and **unobservable** (slab, mantle wedge, melt zone, megathrust stress) features.
- Kahoot/slideshow handled separately; 3D model is a self-contained interactive class demo. "Compare zones" mode satisfies the "widely applicable" rubric row.
- **JFAST / pelagic clay content fully removed**; the drill story survives only as a short paragraph in the Sources panel.
- **Ocean is a single surface sheet** (no underside/body): water physically cannot appear beneath the seafloor; the surface deforms with the seabed during rupture.
- **Locked-stage buildup**: plates keep converging (orange arrows run through all stages), the fault stays stuck, and inland land bows upward storing elastic strain over ~500–1,000 years. A thin orange **strain meter** above the coast rises during "Before" and falls at rupture.
- **Rupture → tsunami chain**: strain release is gradual with the rupture front; seafloor snaps up at the trench and uplift flows smoothly into the traveling tsunami wave with no jump.
- **Timeline lives in a top bar** as one "Simulation time" slider with colored Before/During/After zones and clickable timestamps along the slider (zone start times); each timestamp highlights the current stage and jumps when clicked.

## Brand personality & voice

- Scientific, credible, honest about simulation limits; interactive education over pure animation. Data tags: measured / estimated / illustrative.
- User repeatedly confused by abstract/nuanced or physically-nonsensical-looking visuals — favor clear, legible, literal, physically plausible visualization over completeness.

## Visual design & UX direction

- Sophisticated scientific visualization: depth grading, ocean transparency, refined materials/lighting, professional annotations.
- Geometry: ocean is a **single displaced grid sheet with no bottom face**; one continuous slab; volcanic arc on land above melt zone with connected conduit.
- **Labels must always render on top of rock/water.** Keep this invariant.
- Continuity of motion: no all-at-once stage switches; rupture bump blends into traveling wave (~25 s).
- Underwater plate-motion arrows are amber/orange (not blue) with explanatory label ("plate motion, 8.3–8.5 cm/yr"); they run in every stage.
- **Before-stage shape**: leading edge of overriding plate near the trench is pressed **downward** under compression while land farther inland bows upward (ruler-against-a-table-edge profile), not simple uniform rise.
- **Visible subduction**: Pacific plate visibly creeps down-dip during Before (slow repeating dive); oceanic crust has a faint scrollable stripe pattern flowing toward the trench so motion reads from any camera angle. Creep eases to zero by end of Before so rupture starts from rest.
- Avoid: near-black buried rock (use brighter colors + soft self-glow); large saturated bands occluding labels; blue arrows reading as water; water geometry under the seafloor; floating yellow sliver artifacts.
- Verified parameters in labels/readouts: 8.3–8.5 cm/yr convergence, ~130 Myr plate, trench 8 km deep, 24–32 km hypocenter, 450–500 × 150–200 km rupture, 50–70+ m shallow slip, 38–40.5 m Miyako run-up, no-eruptions note, 500–1,000 years strain accumulation.
- Panels: Systems (inputs/interactions/outputs), Compare zones (Cascadia vs Sumatra 2004), 4-question knowledge check, cited Sources panel.
- Stack: Three.js, Vite, vanilla ES modules, OrbitControls, modular architecture. No React.

## Decisions, constraints & rationale

- Credit-budget constraint: every phase must end runnable/exportable; keep `OPEN-ME.html` fallback (outdated, untouched).
- Ocean rebuild: replaced block/thin-block water body in `geology.js` with a pure surface sheet; the water deformation map is built **directly from the plane's own vertices** (generic surface-matcher requires exact coordinate matches — a new plane grid would freeze the tsunami).
- Prompt 1 (done): stage buttons and description box removed; clickable timestamp row added (interface.js + CSS), build passing.
- Prompt 2 (done): Before-stage strain profile rebuilt in earthquake.js as pressed-down trench edge + inland bulge; rigid down-dip creep follows the fault dip so plate-interface contact is preserved; creep eases to zero at stage end; scrubbing backwards resets plate positions; build passes.
- Known prior bug fixed: `frontFactor` missing from `earthquake.js` imports.
- Preserved: modular scene/geology/earthquake/tsunami/interface/info/labels/config structure, scrubbable deterministic timeline, layer toggles, camera presets, cited Sources panel.
- `CHECKPOINT.md` holds manual test steps (no in-environment browser).

## Open questions & assumptions

- Prompt 2 awaits user visual confirmation: scrub the Before zone slowly to verify the down-press reads clearly.
- Next planned step: **prompt 3 — remove the floating yellow sliver during the During stage** (user will send "do prompt 3").
- Earlier rebuild items (surface-sheet ocean, bulge buildup, strain meter, top bar) not yet fully visually verified. Key checks: Before stage reads as pressed edge + rising inland; no water under the seafloor during rupture; bump-to-wave transition continuous; slider zones match stage boundaries; labels legible everywhere; no leftover clay artifacts.
- Assumption: removing/simplifying nuanced features and favoring literal physics improves clarity for this audience without hurting the rubric (evidence still covered via Sources panel).
- Open: scope of further accessibility/polish pass; README update; Explore-subduction comparison behavior tweaks.