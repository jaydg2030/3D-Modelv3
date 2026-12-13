import { FACTS, COMPARE } from './config.js';

// Educational copy for clickable structures. Every number is tagged
// [measured], [estimate], or [simulation].
export const INFO = {
  pacific: {
    title: 'Pacific Plate',
    body: `Cold, dense ocean floor about 130 million years old, sinking westward under Japan at ${FACTS.convergence}. That sounds slow, but over 500–1,000 years the locked zone stores enormous force like a compressed spring. Its own weight (slab pull) is the engine that drives the subduction. <em>[measured age and rate]</em>`,
  },
  okhotsk: {
    title: 'Okhotsk Plate (overriding plate)',
    body: 'The plate Japan sits on. It is pushed and bent by the Pacific Plate diving underneath. Some scientists group this region with the North American Plate instead — both names describe the same upper plate here.',
  },
  trench: {
    title: 'Japan Trench',
    body: `A deep underwater valley ${FACTS.trenchDist}, plunging to ${FACTS.trenchDepth}. Here the Pacific Plate bends and dives beneath the Okhotsk Plate along an interface dipping ${FACTS.trenchDip}. Seawater fills the gap. <em>[measured]</em>`,
  },
  jfast: {
    title: 'JFAST Pelagic Clay Layer (<5 m) — micro-scale',
    body: `<strong>Unobservable underground — discovered by drilling.</strong> The 2012 JFAST expedition cored the fault ${FACTS.jfast}.<br/><br/><strong>Thermal pressurization:</strong> ${FACTS.thermalPressurization}.<br/><br/>This <em>micro-scale</em> layer (millimeters to meters) is what let the <em>macro-scale</em> fault release 50–70+ m of slip all the way to the seafloor — and it is why the 2011 tsunami was so enormous. <em>[measured core, interpreted mechanism]</em>`,
  },
  'oc crust': {
    title: 'Oceanic Crust',
    body: 'The thin, dense basalt layer on top of the Pacific Plate. New ocean crust forms at mid-ocean ridges and slowly moves toward trenches like this one.',
  },
  lith: {
    title: 'Oceanic Lithosphere',
    body: 'The strong, rigid outer layer of the Earth under the ocean: crust plus the cool upper mantle glued to it. Rigid enough to bend, break, and dive into the mantle.',
  },
  cont: {
    title: 'Okhotsk Plate — Continental Crust',
    body: `The thick, lighter rock that makes up northern Honshu. Elastic rebound in 2011: its leading edge snapped east ~4–5 m and the coastline dropped 0.5–1.2 m, while the trench-ward seafloor shot up 7–10 m. <em>${FACTS.subsidence}</em>`,
  },
  wedge: {
    title: 'Mantle Wedge (80–150 km deep)',
    body: `Hot, solid rock shaped like a wedge above the sinking plate. At 80–150 km depth, ${FACTS.mantleWedge}. <strong>Important:</strong> ${FACTS.noEruption}. <em>[measured: no eruption followed 2011]</em>`,
  },
  asth: {
    title: 'Asthenosphere',
    body: 'A hot, weak layer of the upper mantle. It is still solid rock, not a pool of molten magma — but over millions of years it flows slowly, like extremely thick putty. This slow flow drags tectonic plates along.',
  },
  fault: {
    title: 'Megathrust Fault (shallow seismogenic zone)',
    body: `The giant boundary where the Pacific Plate scrapes beneath the overriding plate, from the surface down to about 50 km. This is the cold, brittle <strong>seismogenic zone</strong> where rock locks, strains, and fractures: ${FACTS.seismogenic}. The shallow part was locked for ${FACTS.strainBuildup} — then broke in 2011 with ${FACTS.slip}. Rupture area: ${FACTS.rupture}. <em>[measured/estimated]</em>`,
  },
  hypocenter: {
    title: 'Hypocenter',
    body: `The point where the rupture began: ${FACTS.hypocenter}. From here the fault tore outward at several kilometers per second for about three minutes, shaking Honshu for up to six minutes. <em>[measured]</em>`,
  },
  melt: {
    title: 'Mantle Melting Zone',
    body: 'Where water released by the sinking plate mixes with the hot mantle wedge, rock melts far more easily (the way salt melts ice). The molten rock is buoyant, so it gathers and rises toward the surface. <em>[illustrative visualization]</em>',
  },
  volcano: {
    title: 'Volcanic Arc',
    body: 'Chain of volcanoes that forms on the overriding plate, roughly where melted rock from the mantle wedge reaches the surface. Tohoku\u2019s nearby volcanoes, like Zao and Azuma, are part of this arc behind the trench. <em>[arc location simplified]</em>',
  },
  wb: {
    title: 'Earthquake Depth Pattern',
    body: 'Earthquakes in a subduction zone line up along the sinking plate: shallow near the trench, deepening inland beneath the volcanic arc (often hundreds of kilometers down). Mapping these depths traces the shape of the descending slab. Colors here mark shallow, intermediate, and deep quakes. <em>[positions illustrative, pattern is real]</em>',
  },
};

export const QUIZ = [
  {
    q: 'Which plate dives beneath Japan in this simulation?',
    options: ['Pacific Plate', 'Okhotsk Plate', 'Continental crust'],
    correct: 0,
    explain: 'The Pacific Plate subducts beneath the Okhotsk Plate at the Japan Trench.',
  },
  {
    q: 'What actually generated the 2011 tsunami?',
    options: ['An underwater explosion', 'Sudden uplift of the seafloor displacing seawater', 'Strong onshore winds'],
    correct: 1,
    explain: 'The megathrust rupture abruptly pushed the seafloor up, moving the entire water column above it and launching the tsunami.',
  },
  {
    q: 'Why do earthquakes get deeper as you move inland from the trench?',
    options: [
      'They follow the sinking plate, which bends deeper beneath the continent',
      'Inland rocks are heavier',
      'The ocean is deeper inland',
    ],
    correct: 0,
    explain: 'Quakes occur inside the descending slab, so their depths trace the plate as it dives into the mantle.',
  },
  {
    q: 'What role does water play in making magma?',
    options: [
      'Water cools the mantle so it cracks',
      'Water helps hot mantle rock melt at lower temperatures',
      'Water has no role',
    ],
    correct: 1,
    explain: 'Dehydration of the sinking plate releases water that lowers the melting point of the mantle wedge above it, feeding the volcanic arc.',
  },
  {
    q: 'Why is the volcanic arc located inland rather than right at the trench?',
    options: [
      'Melting happens where the sinking plate is deep enough to release water, well inland of the trench',
      'Lava cannot form underwater',
      'The trench is too cold',
    ],
    correct: 0,
    explain: 'Water is released at depth; the melt rises through the wedge and erupts inland, forming a chain of volcanoes parallel to the trench.',
  },
];

export const SYSTEMS = {
  inputs: {
    title: 'System Inputs \u2014 what drives subduction',
    rows: [
      ['Thermal & gravitational energy', 'Mantle convection and slab pull: the dense, ~130-Myr-old Pacific Plate sinks into the asthenosphere under its own weight at 8.3\u20138.5 cm/yr. <em>[measured rate; interpretive mechanism]</em>'],
      ['Hydrosphere & sediment input', 'Seawater enters the trench, saturating the <5 m pelagic clay layer that gets carried down with the plate. <em>[measured, JFAST cores]</em>'],
    ],
  },
  internal: {
    title: 'Internal Interactions \u2014 across scales',
    rows: [
      ['Macro-scale (hundreds of km)', 'Centuries of elastic strain accumulate as the locked megathrust drags the leading edge of the Okhotsk Plate down and bulges the inland coast up \u2014 then release in seconds-to-minutes elastic rebound. <em>[published estimate: 500\u20131,000 yrs since the 869 J\u014dgan quake]</em>'],
      ['Micro-scale (millimeters\u2013meters)', 'Thermal pressurization inside the <5 m smectite clay: frictional heat flashes pore water to pressure, dropping fault friction to near zero \u2014 enabling 50\u201370+ m of slip to the trench. <em>[JFAST core interpretation]</em>'],
      ['Deep scale (100+ km)', 'Dehydration of the sinking plate drives flux melting in the mantle wedge \u2014 feeding volcanoes, but entirely separate from the shallow faulting. No eruption followed 2011. <em>[measured: no eruption]</em>'],
    ],
  },
  outputs: {
    title: 'System Outputs \u2014 what came out',
    rows: [
      ['Seismic energy', 'Mw 9.1 P, S, and surface waves shook Honshu for up to 6 minutes. <em>[measured, USGS/JMA]</em>'],
      ['Permanent crustal deformation', '50\u201370+ m trench-ward slip; seafloor up 7\u201310 m; coastline down 0.5\u20131.2 m and 4\u20135 m east. <em>[measured, seafloor geodesy + GPS]</em>'],
      ['Hydrodynamic energy', 'Billions of tons of seawater displaced, generating a tsunami that reached 38\u201340.5 m run-up at the Sanriku coast. <em>[measured, field surveys]</em>'],
    ],
  },
};

export const COMPARISON = {
  intro: 'The same ocean-trench subduction model explains other subduction zones worldwide. Same mechanism \u2014 different crust, sediment, and slip.',
  zones: [
    { key: 'japan', tag: 'This model' },
    { key: 'cascadia', tag: 'Comparison' },
    { key: 'sumatra', tag: 'Comparison' },
  ],
  extra: [
    { q: 'Could Cascadia produce a T\u014dhoku-style tsunami?', a: 'Yes \u2014 the 1700 Mw ~9.0 earthquake did exactly that, recorded in Japanese tsunami records and drowned ghost forests. The mechanism is identical; only crust age, sediment type, and rate differ.' },
  ],
};


QUIZ.push(
{
  "q": "What did the JFAST drilling expedition find inside the shallow fault zone?",
  "options": [
    "Liquid magma",
    "A layer less than 5 m thick of weak water-rich clay",
    "Hardened diamond"
  ],
  "correct": 1,
  "explain": "JFAST cored the fault 850 m below the seafloor and found a <5 m layer of smectite-rich pelagic clay. Friction there collapsed to near zero during the quake (thermal pressurization)."
});
