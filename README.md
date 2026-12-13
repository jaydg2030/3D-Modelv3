# Interactive 3D Simulation — 2011 Tōhoku-Oki Earthquake & Tsunami

A "science museum exhibit" in your browser: a labeled 3D cross-section of the
Japan Trench where you can watch the Pacific Plate lock, snap, and generate the
tsunami that struck northeast Japan on 11 March 2011.

Built with **Three.js + Vite + vanilla JavaScript** (no frameworks, no login, no server).

## What you can do

- **Orbit, pan, and zoom** the 3D cross-section; fly to Overview, Deep-ocean, Coast,
  or Cross-section presets with one click.
- **Scrub a timeline** through three stages:
  1. **Locked** — the Pacific Plate creeps toward Japan at a few centimeters per year
     while the shallow megathrust fault stores elastic strain (shown as springs).
  2. **Rupture** — the fault tears from a hypocenter ~30 km deep for ~3 minutes,
     the seafloor lurches upward, the coast sinks slightly, and seismic waves radiate.
  3. **Tsunami** — the displaced seafloor launches a long, low deep-ocean wave that
     slows, piles up, and floods the coast.
- **Click any structure** (Pacific Plate, Okhotsk Plate, Japan Trench, megathrust fault,
  mantle wedge, asthenosphere, oceanic/continental crust, hypocenter) for a short,
  student-friendly explanation.
- **Toggle layers**, seismic waves, and text labels.
- **Try a hypothetical scenario** comparing a smaller fault slip with the real 2011 rupture
  (clearly labeled as hypothetical).
- **Take a 2-question knowledge check** with instant feedback.

## Measured vs. estimated vs. simulated

Every number in the app is tagged:

- **[measured]** — recorded by instruments or field surveys.
- **[estimate]** — published scientific estimates.
- **[simulation]** — simplified value invented for clarity in this model.

Key values used (see the in-app Sources panel for the full tagged list):

- Magnitude: **Mw 9.1** (USGS), **M 9.0** (JMA) — measured.
- Hypocenter ~30 km deep, ~130 km east of Sendai — measured (USGS).
- Plate convergence ~8–9 cm/yr — published estimate (long-term rate, not earthquake speed).
- Rupture ~300–500 km long × 150–200 km wide, ~3 minutes — published estimates.
- Max fault slip up to ~50 m near the trench — published estimates.
- Tide-gauge maxima: **Soma 9.3 m**, **Miyako 8.5 m**, **Ofunato 8.0 m**,
  **Ishinomaki-Ayukawa 7.6 m** — measured (JMA via NOAA/NGDC).
- Maximum run-up **38.9 m at Aneyoshi, near Miyako** — measured (2011 joint survey).
- Sendai Plain flooding up to ~5 km inland — measured (field survey).

Unverifiable values were omitted rather than invented.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Deploy (GitHub Pages)

1. Push this repository to GitHub.
2. In **Settings → Pages**, choose **GitHub Actions** as the source and use the standard
   Vite deploy workflow (build → upload `dist/` → deploy).
3. The site goes live at `https://<user>.github.io/<repo>/`.

The Vite config uses relative asset paths (`base: ''`), so the build works at any
GitHub Pages repository subpath without extra configuration.

## Transferring to another subduction zone

All geometric and tectonic parameters live in `src/config.js`:

- `SLAB_TOP_PTS` — slab dip / trench geometry.
- `TL` — stage durations (rupture span, tsunami arrival).
- `FACTS` — the cited numbers shown in the UI.
- Palette (`COL`), scene width (`Z_HALF`), and camera presets (`VIEWS`).

To adapt to Cascadia or Chile, replace the slab profile, convergence figure, and
observation facts; the animation modules read everything else from these shared values.

## Sources

- USGS Earthquake Event Page — M 9.1, 2011 Great Tōhoku Earthquake.
- Japan Meteorological Agency (JMA) magnitude and tide-gauge reports.
- NOAA / NGDC tsunami database compilation (tide-gauge amplitudes, field-survey run-up),
  e.g. "2011 Tohoku earthquake and tsunami data available from NOAA/NGDC", *Journal of
  Disaster Research* (2011).
- Mori et al. (2011), 2011 Tōhoku Earthquake Tsunami Joint Survey Group — run-up and
  inundation surveys.
