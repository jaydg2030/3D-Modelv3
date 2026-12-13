import { FACTS } from './config.js';

// Educational copy for clickable structures. Every number is tagged
// [measured], [estimate], or [simulation].
export const INFO = {
  pacific: {
    title: 'Pacific Plate',
    body: `A huge slab of ocean floor sinking slowly under Japan. It moves about ${FACTS.convergence}. That sounds slow, but over centuries the locked zone stores enormous force like a compressed spring.`,
  },
  okhotsk: {
    title: 'Okhotsk Plate (overriding plate)',
    body: 'The plate Japan sits on. It is pushed and bent by the Pacific Plate diving underneath. Some scientists group this region with the North American Plate instead — both names describe the same upper plate here.',
  },
  trench: {
    title: 'Japan Trench',
    body: 'A deep underwater valley where the Pacific Plate bends and dives beneath the overriding plate. Seawater fills this deep gap.',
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
    title: 'Continental Crust',
    body: 'The thick, lighter rock that makes up Japan itself. It is buoyant, so it does not sink — instead it crumples, lifts, and shakes when the Pacific Plate pushes beneath it.',
  },
  wedge: {
    title: 'Mantle Wedge',
    body: 'Hot, solid rock shaped like a wedge above the sinking plate. Water squeezed out of the descending plate helps some of this rock melt, which is why Japan has many volcanoes.',
  },
  asth: {
    title: 'Asthenosphere',
    body: 'A hot, weak layer of the upper mantle. It is still solid rock, not a pool of molten magma — but over millions of years it flows slowly, like extremely thick putty. This slow flow drags tectonic plates along.',
  },
  fault: {
    title: 'Megathrust Fault',
    body: `The giant boundary where the Pacific Plate scrapes beneath the overriding plate. The shallow part was locked, storing strain for centuries until it broke in 2011. Rupture area: ${FACTS.rupture}. Slip: ${FACTS.slip}.`,
  },
  hypocenter: {
    title: 'Hypocenter',
    body: `The point where the rupture started, about 30 km deep and roughly 130 km east of Sendai (USGS, measured). From here the fault tore outward at several kilometers per second for about three minutes.`,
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
