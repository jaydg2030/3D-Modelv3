# Project memory

## Product intent & audience

- Three.js educational simulation of the 2011 Tōhoku earthquake/tsunami at the Japan Trench; student ESS science project ("modelv3", on GitHub). Rubric: labeled connected parts, evidence-accuracy, self-guided communication, general applicability.
- Must show **before/during/after** and both **observable** (trench, seafloor, tsunami, coastal effects) and **unobservable** (slab, mantle wedge, melt zone, megathrust stress) features.
- Kahoot/slideshow handled separately; 3D model is a self-contained interactive class demo. "Compare zones" mode satisfies the "widely applicable" rubric row.
- **JFAST / pelagic clay content fully removed** from the model (user found it confusing and unreadable); the drill story survives only as a short paragraph in the Sources panel. Quiz question, layer toggle, label, and 3D geometry all removed.
- **Tsunami mechanics rebuilt from scratch** after user rejected prior implementation. New continuous chain: rupture bump over trench → peels off into a single wave train → shoaling growth → shore drawdown → landfall crest → flooding pushes inland → drains back.
- **Pre-rupture buildup rebuilt**: during "Before", the Okhotsk plate's leading edge is visibly dragged down/toward trench (stuck to the sinking Pacific plate), inland side bulges, ocean surface follows the coast sag; orange arrows show plate motion. Release is gradual as rupture spreads.

## Brand personality & voice

- Scientific, credible, honest about simulation limits; interactive education over pure animation. Data tags: measured / estimated / illustrative.
- User repeatedly confused by abstract/nuanced features (clay layers, subtle plate tilting) — favor clear, legible, literal visualization over completeness.

## Visual design & UX direction

- Sophisticated scientific visualization: depth grading, ocean transparency, refined materials/lighting, professional annotations.
- Geometry: single ocean surface, one continuous slab, volcanic arc on land above melt zone with connected conduit.
- **Labels must always render on top of rock/water** — a large yellow (clay) band previously blocked many labels; now all text labels draw over everything. Keep this invariant.
- Continuity of motion: no all-at-once stage switches; strain releases gradually with the rupture front; rupture bump blends into the traveling wave (~25 s).
- Underwater plate-motion arrows are amber/orange (not blue) with an explanatory label ("plate motion, 8.3–8.5 cm/yr").
- Avoid: near-black buried rock (unreadable under shadow — use brighter colors + soft self-glow); large saturated bands (e.g. gold) that occlude labels; blue arrows that read as water.
- Verified parameters in labels/readouts: 8.3–8.5 cm/yr convergence, ~130 Myr plate, trench 8 km deep, 24–32 km hypocenter, 450–500 × 150–200 km rupture, 50–70+ m shallow slip, 38–40.5 m Miyako run-up, no-eruptions note.
- Panels: Systems (inputs/interactions/outputs), Compare zones (Cascadia vs Sumatra 2004), 4-question knowledge check, cited Sources panel.
- Stack: Three.js, Vite, vanilla ES modules, OrbitControls, modular architecture. No React.

## Decisions, constraints & rationale

- Credit-budget constraint: every phase must end runnable/exportable; keep `OPEN-ME.html` fallback (outdated).
- JFAST/clay removal touched `subduction.js` (geometry), `main.js` (stage logic), `interface.js`/`info.js` (quiz, descriptions, layer toggle), `config.js` (clay color) — kept only as a Sources paragraph.
- Tsunami rebuild lives in `deform.js` (new wave model using `seafloorDisp` and `frontFactor`) with cleanup in `earthquake.js`, `main.js`, `tsunami.js`, `interface.js`. Note: avoid duplicating `frontFactor` in `deform.js`.
- Preserved: modular scene/geology/earthquake/tsunami/interface/info/labels/config structure, scrubbable deterministic timeline, layer toggles, camera presets, cited Sources panel.
- `CHECKPOINT.md` holds manual test steps (no in-environment browser); run-up figure and scenario label updated in UI template.

## Open questions & assumptions

- The rebuild (JFAST removal, new buildup, new tsunami, label fix) not yet visually verified in-environment; user must run the full 0:00–12:00 timeline. Key checks: buildup reads as plate dragging (not just "top angling down"); bump-to-wave and release transitions read continuously; flooding synchronized with landfall; labels legible everywhere; no leftover clay artifacts.
- Assumption: simplifying/removing nuanced unobservable features improves clarity for this audience without hurting the rubric (evidence still covered via Sources panel).
- Open: scope of further accessibility/polish pass; README update; Explore-subduction comparison behavior tweaks.