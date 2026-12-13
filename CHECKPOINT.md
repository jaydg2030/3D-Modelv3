# Manual browser test steps

No browser in the build environment — run through these by hand after loading the app.

## Core timeline
1. Load the app; overview camera shows one continuous ocean surface (no flicker between two water bodies).
2. Before stage: the coast slowly sags and the inland area bulges up (elastic strain loading). No spring coils anywhere in the model.
3. During stage: the seafloor snaps east as well as up — trench-ward seafloor rises, the coastline drops. Fault ribbon sweeps orange as the rupture front passes.
4. After stage: tsunami crest travels landward, flood sheet spreads over the Sendai plain side, tide-gauge markers appear.

## New features
5. Layers list has a "JFAST clay layer (shallow fault)" checkbox — toggling hides the dark clay ribbon on the shallow fault.
6. Clay ribbon moves with the seafloor during rupture (no detachment).
7. A "JFAST drill site" label appears near the trench early in the tsunami stage, then fades.
8. Click the dark clay ribbon — an info panel explains the <5 m pelagic clay and thermal pressurization.
9. Volcanic arc: the cone now sits ON the overriding plate surface inland, with the melt zone directly below it in the mantle wedge and a conduit connecting them.
10. "Systems" button opens a panel with Inputs / Internal interactions (macro, micro, deep scales) / Outputs.
11. "Compare zones" button opens Japan vs Cascadia vs Sumatra comparison cards.
12. Sources panel now lists JFAST, thermal pressurization, trench depth, seismogenic zone, mantle wedge, and the no-eruption fact.
13. Knowledge check includes the four new questions (JFAST, subsidence, no eruptions, Sumatra vs Tohoku).
14. New camera preset "Fault zone (JFAST)" flies close to the shallow fault.

## Regression
15. Views, layer toggles, slip scenario, quiz, and picking all still work; scrubbing backwards resets the plates, water, and clay.