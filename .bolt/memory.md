# Project memory

## Product intent & audience

- Three.js educational simulation of the 2011 Tōhoku earthquake/tsunami at the Japan Trench; student science project ("modelv3", on GitHub).
- Goal: transform into a polished, scientifically accurate professional-grade educational experience with honesty labeling (measured vs. estimated vs. illustrative) — no invented measurements.
- Audience: students; experience should generalize to subduction zones via a separate general learning mode.

## Brand personality & voice

- Scientific, credible, honest about simulation limits; educational but interactive rather than purely animated.

## Visual design & UX direction

- Target: sophisticated scientific visualization, not a basic diagram. Depth grading, atmospheric depth, better ocean transparency, refined materials/lighting, professional annotations.
- Stack (preserve): Three.js, Vite, vanilla ES modules, OrbitControls, existing modular architecture. No React / no stack replacement.

## Decisions, constraints & rationale

- Phased workflow per user instructions: audit → plan → user approval before editing; no generic rewrite of the project.
- Credit-budget constraint: every phase must end in a working, runnable state with no unfinished code, exportable/downloadable; prioritize high-value science work over polish if credits run low. Keep/refresh `OPEN-ME.html` as the single-file no-server fallback export.
- Known blocking bug: `index.html` loads `/src/main.js` but all modules live in project root — one-line path fix is step 1 so a working model exists ASAP.
- Planned improvements (pending user approval): volcanic arc + magma visuals, slab-dehydration effect, earthquake depth distribution, "Explore subduction" general mode, visual pass, quiz expansion, accessibility, production build + manual QA (no untested claims).
- Keep: modular scene/geology/earthquake/tsunami/interface/info/labels/config structure, scrubbable deterministic timeline, layer toggles, camera presets, cited Sources panel, honest data-source tags.

## Open questions & assumptions

- Awaiting user approval of the improvement plan before any file edits.
- Audit based on static code reading; actual browser rendering not yet verified.
- Assumed user prefers step-by-step execution with checkpoints over one-shot rewrite.