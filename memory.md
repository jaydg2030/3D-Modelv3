# Project memory

## Product intent & audience

- Interactive 3D educational simulation of the Japan Trench and 2011 Tōhoku earthquake + tsunami; "science museum exhibit" feel built around interactive exploration, not a quiz app.
- Audience: high-school students; scientifically accurate but understandable language.
- Every major geological structure needs a useful explanation; simulation is the core, educational extras are secondary.
- Focused on the 2011 Japan Trench event; other subduction zones handled only via transferable configuration (see constraints).

## Brand personality & voice

- Clear, student-friendly, scientifically rigorous; avoids jargon without dumbing down.
- Strict epistemic honesty: every number/visual labeled as measured observation, published estimate, or simplified simulation — never silently mixed. Hypothetical scenarios clearly labeled as such.
- Concise progress reporting; no overclaiming (deployment only claimed after verified public URL).

## Visual design & UX direction

- Labeled 3D cross-section: Pacific Plate subducting beneath overriding plate, oceanic/continental crust, mantle wedge, asthenosphere (visually distinct as slow-flowing solid rock, not magma), megathrust fault, ocean surface above trench.
- Consistent per-layer color scheme; toggleable text labels; readable contrast.
- Camera: default good angle, free orbit/pan/zoom, reset button, view presets.
- Controls: scrubbable timeline slider, play/pause/restart, speed controls, stage indicators (Locked / Rupture / Tsunami), layer visibility toggles, seismic-wave toggle, deep-ocean vs. coastal view switch.
- Clickable structures → info panels; optional 1–2 question knowledge check with simple feedback (no full quiz).
- Scenario toggles (clearly marked hypothetical): elastic rebound visualization, smaller slip vs. historical displacement comparison, layer toggles, deep-ocean/coastal comparison.
- Responsive + touch support for mobile; sufficient contrast; no login required.

## Decisions, constraints & rationale

- Tech stack: Three.js + Vite + plain JavaScript (starter is TS; must convert). Three.js is the only new dependency; use bundled camera controls. No database/Supabase — `CHECKPOINT.md` covers recovery, no external services needed.
- Modules: scene, geology, earthquake animation, tsunami animation, controls, info panels.
- Sim stages: (1) Locked — creep at long-term ~8–9 cm/yr with strain accumulation (springs/coloring); (2) Rupture — propagation from ~30 km deep hypocenter, seafloor deformation, radiating seismic waves; (3) Tsunami — long low deep-water waves, shoaling near coast, inundation.
- Data sources: one-pass research on USGS/JMA/NOAA (Mw 9.1 USGS / 9.0 JMA, hypocenter depth, rupture dimensions, tsunami observations e.g. Soma, Ishinomaki, Miyako); Sources/Evidence panel explains data types (GPS, seafloor geodesy, seismometers, tide gauges).
- Transferability: configurable params (convergence rate, trench geometry, slab angle, fault dimensions, illustrative displacement) so Cascadia/Chile could be adapted; brief docs on which params change; no full second simulations.
- Performance: modest polygons, reused geometries/materials, efficient loops, no duplicate objects at playback, resource cleanup; plausible visual approximations over expensive physics.
- All free tools/hosting (GitHub Pages or Cloudflare Pages, Vite build configured); README with description, stack, usage, sources, deployment, public link.
- Workflow: phased (architecture → core scene → earthquake → tsunami → UI/education → testing → deployment); architecture approved before bulk code; core simulation before decorative polish.
- Process constraints: credit-efficient, targeted bug fixes, no regeneration of working files, maintain `CHECKPOINT.md` after milestones, manual testing in Bolt preview first, no assumed local dev tools, no unnecessary deps, resolve build errors before new features.

## Open questions & assumptions

- Host preference (GitHub Pages vs. Cloudflare Pages) — unanswered.
- Exact audience age confirmed only via wording; bilingual labels (EN/JA?) unanswered, assume English-only for now.
- Assumption: no authentication or user data storage needed anywhere in the app.
- Assumption: research figures will be spot-checked once and labeled with source type rather than continuously verified.