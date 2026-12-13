# Project memory

## Product intent & audience

- Three.js educational simulation of the 2011 Tōhoku earthquake/tsunami at the Japan Trench; student ESS science project ("modelv3", on GitHub). Rubric: labeled connected parts, evidence-accuracy, self-guided communication, general applicability.
- Must show **before/during/after** and both **observable** (trench, seafloor, tsunami, coastal inundation) and **unobservable** (slab, mantle wedge, melt zone, megathrust stress) features.
- Kahoot/slideshow handled separately; 3D model is a self-contained interactive class demo. "Compare zones" mode satisfies the "widely applicable" rubric row.
- JFAST / pelagic clay content fully removed; drill story survives only in the Sources panel.
- Ocean is a single surface sheet (no underside/body); water physically cannot appear beneath the seafloor.
- Locked-stage buildup: plates keep converging, fault stays stuck, inland land bows upward storing elastic strain; strain gauge shows accumulation/release.
- Rupture → tsunami chain must be causally ordered: strain → rupture → seafloor displacement → water column displacement → propagation → inundation, with scientifically distinguishable timescales (rupture ~3–4 min; first waves ~10 min to nearby coast).
- Inundation follows terrain elevation, reaches low-lying urban areas, flows around obstacles, and stays continuous with offshore water.

## Brand personality & voice

- Scientific, credible, honest about simulation limits; interactive education over pure animation. Data tags: measured / estimated / illustrative.
- User repeatedly confused by abstract or physically-nonsensical-looking visuals — favor clear, legible, literal, physically plausible visualization; prioritize correct mechanics over layered visual effects.

## Visual design & UX direction

- Sophisticated scientific visualization: depth grading, ocean transparency, refined materials/lighting, professional annotations.
- **Labels always render on top of rock/water** — invariant.
- Underwater plate-motion arrows amber/orange with label ("plate motion, 8.3–8.5 cm/yr"); run in every stage.
- Before-stage shape: pressed-down trench edge + inland bulge, with a concentrated locked patch/asperity near the hypocenter so stress reads non-uniform.
- Visible subduction: down-dip creep + scrolling seafloor stripes; creep eases to zero before rupture.
- Strain meter is a vertical gauge column standing in shallow water just offshore (base buried so it stays grounded as land sinks), labeled "Stored elastic strain"; its label sits under the labels-layer toggle.
- Tsunami: substantial 3D water volume, defined advancing front, coherent surface, depth variation, continuous shoreline interaction; visible from ground-level and bird's-eye cameras.
- Buildings and volcano are re-anchored to the deforming terrain every frame (shared anchoring helper in earthquake.js) — terrain never slides through them.
- Avoid: near-black buried rock; saturated bands occluding labels; blue arrows reading as water; water geometry under the seafloor; floating/detached thin geometry; arbitrary rectangular water boundaries.
- Reference parameters: 8.3–8.5 cm/yr convergence, ~130 Myr plate, trench 8 km deep, 24–32 km hypocenter, 3–4 min rupture, 30–60+ m localized shallow slip, ~10° shallow dip, ~10 min tsunami arrival, 38–40.5 m Miyako run-up, no eruptions, 500–1,000 years strain accumulation. Spatial variation, never uniform application.
- Panels: Systems, Compare zones (Cascadia vs Sumatra 2004), 4-question knowledge check, cited Sources panel.
- Interface: no stage buttons, no text box behind timeline (removed, styles purged), no floating Okhotsk Plate object (plate is the geological block itself); clickable timestamp row in top bar synced to simulation state.
- Stack: Three.js, Vite, vanilla ES modules, OrbitControls, modular architecture. No React.

## Decisions, constraints & rationale

- Credit-budget constraint: every phase must end runnable/exportable; keep `OPEN-ME.html` fallback (outdated, untouched).
- Ocean rebuild: water deformation map built directly from the surface plane's own vertices (generic matcher needs exact coordinates).
- Prompt 1 (done): stage buttons/description box removed; clickable timestamp row added; build passing.
- Prompt 2 (done): Before strain profile, dip-following creep easing to zero, backward scrub resets; build passes. Awaiting user visual confirmation.
- Prompt 3 (done, build passes): "floating yellow strip" root cause was the strain-meter overlay sheet crossing the city — replaced with offshore vertical gauge column (base buried for grounding). Asperity added to strain field; rebound continuous across stage boundaries (rupture releases exactly what Before built; hypocenter marker sinks as locked patch releases). Flat rectangular flood sheet replaced by terrain-following inundation spreading from shoreline (~2 min crossing, respects elevation, then drains; inundation sheet resets on backward scrub). Text box + stale styles removed; no separate plate mesh existed. Buildings/volcano anchored to terrain via shared helper in earthquake.js.
- Root-cause policy: fix underlying geometry/deformation/state conflicts; no visual patching over broken mechanics; no disabling deformation as a shortcut. If architecture can't support a requirement, state the limitation rather than substitute an approximation.
- Preserved: modular scene/geology/earthquake/tsunami/interface/info/labels/config structure, deterministic scrubbable timeline, layer toggles, camera presets, Sources panel.
- `CHECKPOINT.md` holds manual test steps (no in-environment browser).

## Open questions & assumptions

- Prompt 2 & 3 both await user visual confirmation. Acceptance checks: no floating yellow geometry; gauge reads as an instrument offshore; buildings anchored; tsunami visible/continuous from bird's-eye; inundation respects elevation, reaches low urban areas, no arbitrary boundaries; everything resets cleanly on backward scrub; timeline synced; text box and floating plate gone; build succeeds with no runtime errors (last build passed).
- Earlier items (surface-sheet ocean, top bar) not yet fully visually verified: no water under seafloor during rupture; bump-to-wave continuity; slider zones match stage boundaries; labels legible; no clay artifacts.
- Assumption: gauge relocation resolves the "levitating land" perception; favoring literal physics improves clarity without hurting the rubric (evidence via Sources panel).
- Open: further accessibility/polish scope; README update; Compare-zones behavior tweaks.