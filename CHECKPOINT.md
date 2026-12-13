# Manual browser test steps

No browser in the build environment — run through these by hand after loading the app.

## Prompt 3 checks (strain gauge, inundation, interface)
1. Before stage: an orange "Stored elastic strain" gauge column rises in the water near the coast (x ≈ -19), NOT over the city. No thin yellow strip floats through buildings.
2. The strain gauge falls during the During stage and disappears as the rupture completes.
3. Inland bulge includes a stronger dip near the hypocenter (concentrated locked patch) — the sag is not uniform along the coast.
4. Buildings stay glued to the land surface through Before, During and After — terrain never passes vertically through them.
5. After stage: inundation water follows the terrain — the shoreline advances unevenly around higher ground, reaches the low city area, and stays connected to the ocean. No rectangular flood patch.
6. The flood drains back after the wave passes.
7. No empty text box behind the timeline; no floating Okhotsk Plate object; timestamps on the slider still highlight the active stage and jump when clicked.
8. Scrub backwards from After to Before: water, flood, strain gauge, and plates all reset cleanly.

## Core timeline
9. Load the app; overview camera shows one continuous ocean surface (no flicker between two water bodies).
10. Before stage: the coast slowly sags and the inland area bulges up (elastic strain loading).
11. During stage: the seafloor snaps east as well as up — trench-ward seafloor rises, the coastline drops. Fault ribbon sweeps orange as the rupture front passes.
12. After stage: tsunami crest travels landward, tide-gauge markers appear.

## Regression
13. Views, layer toggles (the gauge label hides with "Text labels"), slip scenario, quiz, and picking all still work.
