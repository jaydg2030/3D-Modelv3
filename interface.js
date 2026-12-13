import { INFO, QUIZ, SYSTEMS, COMPARISON } from './info.js';
import { COMPARE } from './config.js';
import { FACTS, TL } from './config.js';


// Builds and wires the entire HTML interface.
export function initInterface(app, sim) {
  app.innerHTML = `
    <div id="canvas-holder"></div>

    <header id="topbar">
      <div id="title-block">
        <h1>2011 Tōhoku-Oki Earthquake &amp; Tsunami</h1>
        <p>An interactive 3D model of the Japan Trench</p>
      </div>
      <div id="stage-chips">
        <button class="chip" data-stage="locked">Before: locked</button>
        <button class="chip" data-stage="rupture">During: rupture</button>
        <button class="chip" data-stage="tsunami">After: tsunami</button>
      </div>
      <div id="topbar-buttons">
        <button id="btn-systems" class="ghost">Systems</button>
        <button id="btn-compare" class="ghost">Compare zones</button>
        <button id="btn-sources" class="ghost">Sources</button>
        <button id="btn-quiz" class="ghost">Check knowledge</button>
        <button id="btn-help" class="ghost">?</button>
      </div>
    </header>

    <button id="btn-menu">Views and layers</button>
    <aside id="left-panel">
      <section class="panel-section">
        <h2>Simulation time</h2>
        <input id="timeline" type="range" min="0" max="${TL.DUR}" step="0.1" value="0" />
        <div id="timeline-readout"><span>Simulation time</span><span id="tval">0:00</span></div>
        <div id="play-row">
          <button id="btn-play">Play</button>
          <button id="btn-restart" class="ghost">Restart</button>
          <select id="speed">
            <option value="6">Slow</option>
            <option value="12" selected>Normal</option>
            <option value="30">Fast</option>
          </select>
        </div>
        <div id="stage-desc"></div>
      </section>

      <section class="panel-section">
        <h2>Views</h2>
        <div id="view-row">
          <button class="viewbtn" data-view="overview">Overview</button>
          <button class="viewbtn" data-view="deepocean">Deep ocean</button>
          <button class="viewbtn" data-view="coast">Coast</button>
          <button class="viewbtn" data-view="section">Cross-section</button>
          <button id="btn-cam-reset" class="ghost">Reset camera</button>
        </div>
      </section>

      <section class="panel-section">
        <h2>Layers</h2>
        <label><input type="checkbox" data-layer="water" checked /> Ocean water</label>
        <label><input type="checkbox" data-layer="slab" checked /> Pacific Plate</label>
        <label><input type="checkbox" data-layer="ovp" checked /> Okhotsk Plate</label>
        <label><input type="checkbox" data-layer="wedge" checked /> Mantle wedge</label>
        <label><input type="checkbox" data-layer="asth" checked /> Asthenosphere</label>
        <label><input type="checkbox" data-layer="fault" checked /> Megathrust fault</label>
      <label><input type="checkbox" data-layer="clay" checked /> JFAST clay layer (shallow fault)</label>
        <label><input type="checkbox" data-layer="labels" checked /> Text labels</label>
        <label><input type="checkbox" data-layer="waves" checked /> Seismic waves</label>
      </section>

      <section class="panel-section">
        <h2>Subduction processes <span class="tag">illustrative</span></h2>
        <label><input type="checkbox" data-subduction="on" checked /> Show subduction processes</label>
        <p class="note">Turns on the volcanic arc, slab dehydration (blue droplets of water leaving the sinking plate), melting in the mantle wedge, and the depth pattern of earthquakes along the sinking plate. All visuals are illustrative, not to scale in time or size.</p>
      </section>

      <section class="panel-section">
        <h2>Scenarios <span class="tag">hypothetical</span></h2>
        <label class="scenario"><input type="radio" name="slip" value="historical" checked /> 2011 slip (50–70+ m at the trench, measured)</label>
        <label class="scenario"><input type="radio" name="slip" value="smaller" /> Smaller hypothetical slip (~1/4 as much)</label>
        <p class="note">The smaller-slip scenario is NOT the real 2011 event — it shows how much less tsunami a smaller rupture would make.</p>
      </section>
    </aside>

    <div id="info-panel" class="hidden">
      <button id="info-close" class="ghost">Close</button>
      <h2 id="info-title"></h2>
      <div id="info-body"></div>
    </div>

    <div id="sources-panel" class="hidden">
      <button id="sources-close" class="ghost">Close</button>
      <h2>Sources &amp; Evidence</h2>
      <div class="legend">
        <p><strong>[measured]</strong> — recorded by instruments or field surveys (USGS, JMA, NOAA).</p>
        <p><strong>[estimate]</strong> — published scientific estimates, not direct readings.</p>
        <p><strong>[simulation]</strong> — simplified value invented for this model's clarity.</p>
      </div>
      <ul>
        <li><strong>Magnitude:</strong> ${FACTS.magnitudeUSGS}; ${FACTS.magnitudeJMA}.</li>
        <li><strong>Hypocenter:</strong> ${FACTS.hypocenter}</li>
        <li><strong>Plate convergence:</strong> ${FACTS.convergence}</li>
        <li><strong>Rupture:</strong> ${FACTS.rupture}</li>
        <li><strong>Fault slip:</strong> ${FACTS.slip}</li>
        <li><strong>Coastal sinking:</strong> ${FACTS.subsidence}</li>
        <li><strong>Tide gauges:</strong> ${FACTS.tideGauges}</li>
        <li><strong>Run-up:</strong> ${FACTS.runupMax}</li>
        <li><strong>Inundation:</strong> ${FACTS.inundation}</li>
        <li><strong>JFAST clay layer:</strong> ${FACTS.jfast}</li>
        <li><strong>Thermal pressurization:</strong> ${FACTS.thermalPressurization}</li>
        <li><strong>Trench depth:</strong> ${FACTS.trenchDepth}</li>
        <li><strong>Seismogenic zone:</strong> ${FACTS.seismogenic}</li>
        <li><strong>Mantle wedge & arc:</strong> ${FACTS.mantleWedge}</li>
        <li><strong>No 2011 eruptions:</strong> ${FACTS.noEruption}</li>
        <li><strong>Evidence types:</strong> GPS land-motion data, seafloor geodesy, seismometers, tide gauges, DART deep-ocean sensors, post-tsunami field surveys, and geological deposits from older tsunamis.</li>
      </ul>
      <p class="note">This 3D model is a teaching aid. Sizes, speeds, and wave shapes are simplified for visibility and are not a precise reconstruction.</p>
    </div>

    <div id="systems-panel" class="hidden">
      <button id="systems-close" class="ghost">Close</button>
      <h2>Subduction as a System</h2>
      <p class="note">Inputs interact across scales to produce outputs — the model you are looking at is a system.</p>
      <h3>System Inputs \u2014 what drives subduction</h3>
      <ul>
        <li><strong>Thermal & gravitational energy:</strong> Mantle convection and slab pull \u2014 the dense, ~130-Myr-old Pacific Plate sinks into the asthenosphere under its own weight at 8.3\u20138.5 cm/yr. <em>[measured rate]</em></li>
        <li><strong>Hydrosphere & sediment input:</strong> Seawater enters the trench, saturating the <5 m pelagic clay layer carried down with the plate. <em>[measured, JFAST cores]</em></li>
      </ul>
      <h3>Internal Interactions \u2014 across scales</h3>
      <ul>
        <li><strong>Macro-scale (hundreds of km):</strong> Centuries of elastic strain in the overriding Okhotsk Plate \u2014 locked, bent down at the coast, bulging inland \u2014 then released in minutes of elastic rebound. <em>[estimate: 500\u20131,000 yrs since 869 J\u014dgan]</em></li>
        <li><strong>Micro-scale (mm\u2013m):</strong> Thermal pressurization in the <5 m smectite clay \u2014 frictional heat pressurizes trapped pore water, dropping friction to near zero, enabling 50\u201370+ m of slip to the trench. <em>[JFAST interpretation]</em></li>
        <li><strong>Deep scale (100+ km):</strong> Dehydration of the sinking plate drives flux melting in the mantle wedge \u2014 feeding volcanoes, separate from shallow faulting. <em>[measured: no eruption in 2011]</em></li>
      </ul>
      <h3>System Outputs</h3>
      <ul>
        <li><strong>Seismic energy:</strong> Mw 9.1 P, S, and surface waves shook Honshu for up to 6 minutes. <em>[measured]</em></li>
        <li><strong>Permanent deformation:</strong> 50\u201370+ m trench-ward slip; seafloor up 7\u201310 m; coast down 0.5\u20131.2 m and 4\u20135 m east. <em>[measured]</em></li>
        <li><strong>Hydrodynamic energy:</strong> Billions of tons of seawater displaced \u2014 tsunami ran up 38\u201340.5 m at Miyako. <em>[measured]</em></li>
      </ul>
      <p class="note">Same system, different zones \u2014 see the Compare zones tab.</p>
    </div>

    <div id="compare-panel" class="hidden">
      <button id="compare-close" class="ghost">Close</button>
      <h2>Same Model, Other Zones</h2>
      <p>The same ocean-trench subduction model explains subduction zones worldwide \u2014 same mechanism, different crust, sediment, and slip.</p>
      <div class="zone-card">
        <h3>Japan Trench (2011 T\u014dhoku) <span class="tag">this model</span></h3>
        <p><strong>Mechanism:</strong> 130-Myr-old Pacific Plate dives beneath the Okhotsk Plate at 8.3\u20138.5 cm/yr. Centuries of locking, then elastic rebound: 50\u201370+ m of shallow slip reached the trench.</p>
        <p><strong>Key trait:</strong> Thin (<5 m) smectite-rich pelagic clay let thermal pressurization drop friction to near zero \u2014 enabling the extreme shallow slip.</p>
      </div>
      <div class="zone-card">
        <h3>Cascadia (Pacific Northwest, USA/Canada) <span class="tag">comparison</span></h3>
        <p><strong>Shared mechanism:</strong> Juan de Fuca Plate subducts beneath the North American Plate at a locked trench \u2014 identical elastic rebound, coastal subsidence, and tsunami cycles. The 1700 Mw ~9.0 earthquake left ghost forests along the coast.</p>
        <p><strong>Key difference:</strong> Subducts younger, warmer crust (~4 cm/yr) beneath thick sandy continental sediments from the Columbia River, rather than thin pelagic clay.</p>
      </div>
      <div class="zone-card">
        <h3>2004 Sumatra\u2013Andaman (Indian Ocean, Mw 9.1\u20139.3) <span class="tag">comparison</span></h3>
        <p><strong>Shared mechanism:</strong> Indo-Australian Plate subducts beneath the Burma Microplate at the Sunda Trench \u2014 massive shallow seafloor uplift launched a trans-oceanic tsunami.</p>
        <p><strong>Key difference:</strong> Ruptured ~1,300 km at an oblique angle with ~15\u201320 m of slip, versus T\u014dhoku\u2019s compact ~450\u2013500 km zone with far higher concentrated slip (50\u201370+ m).</p>
      </div>
      <h3>Think about it</h3>
      <p><strong>Could Cascadia produce a T\u014dhoku-style tsunami?</strong> Yes \u2014 the 1700 Mw ~9.0 earthquake did exactly that, recorded in Japanese tsunami records and drowned ghost forests. Same mechanism, different crust age, sediment type, and rate.</p>
    </div>
    <div id="quiz-panel" class="hidden">
      <button id="quiz-close" class="ghost">Close</button>
      <h2>Quick knowledge check</h2>
      <div id="quiz-body"></div>
    </div>

    <div id="help-panel" class="hidden">
      <button id="help-close" class="ghost">Close</button>
      <h2>How to use</h2>
      <p><strong>Orbit</strong> by dragging, <strong>zoom</strong> with the scroll wheel or a pinch, <strong>pan</strong> with two fingers or right-drag.</p>
      <p><strong>Click</strong> any rock layer, the fault, or a text label to learn what it is.</p>
      <p><strong>Play</strong> the timeline or drag the slider to jump between Locked, Rupture, and Tsunami stages.</p>
      <p><strong>Views</strong> fly the camera to preset angles (deep ocean vs coast).</p>
      <p><strong>Layers</strong> toggle individual geological structures on and off.</p>
      <p><strong>Systems</strong> breaks the whole subduction engine down into inputs, internal interactions across scales, and outputs. <strong>Compare zones</strong> applies the same model to Cascadia and Sumatra.</p>
      <p><strong>Scenarios</strong> let you compare a smaller hypothetical fault slip with the real 2011 rupture.</p>
    </div>

    <footer id="hintbar">Drag to orbit · Scroll to zoom · Click layers or labels to learn more</footer>
  `;

  const $ = sel => app.querySelector(sel);

  function fmt(t) {
    const total = Math.round(t);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
  }

  function stageOf(t) {
    if (t < TL.LOCK_END) return 'locked';
    if (t < TL.RUPTURE_END) return 'rupture';
    return 'tsunami';
  }

  const STAGE_DESC = {
    locked: `<strong>Before \u2014 locked (500\u20131,000 yrs of strain).</strong> Friction locks the shallow megathrust. The sinking Pacific Plate (8.3\u20138.5 cm/yr) drags the leading edge of the Okhotsk Plate downward while compressing and slowly bulging the inland coast upward. <em>[estimate: strain building since the 869 J\u014dgan quake]</em>`,
    rupture: `<strong>During \u2014 March 11, 2011, 14:46 JST.</strong> Stress overcomes friction; the compressed plate snaps east like a released spring. Trench seafloor shoots up 7\u201310 m and moves ~50 m east; the coastline drops 0.5\u20131.2 m. In the <5 m JFAST clay, thermal pressurization drops friction to near zero. <em>[measured]</em>`,
    tsunami: `<strong>After \u2014 tsunami.</strong> The uplifted water column splits: one wave races across the Pacific, the other hits Sanriku\u2019s ria bays, shoaling to 38\u201340.5 m run-up at Miyako. <em>[measured]</em>`,
  };

  const stageButtons = Array.from(app.querySelectorAll('.chip'));
  function refreshStage(t) {
    const st = stageOf(t);
    stageButtons.forEach(b => b.classList.toggle('active', b.dataset.stage === st));
    $('#stage-desc').innerHTML = STAGE_DESC[st];
  }

  sim.onScrub = t => {
    $('#timeline').value = t;
    $('#tval').textContent = fmt(t);
    refreshStage(t);
  };

  stageButtons.forEach(b =>
    b.addEventListener('click', () =>
      sim.setT(b.dataset.stage === 'locked' ? 0 : b.dataset.stage === 'rupture' ? TL.LOCK_END : TL.RUPTURE_END)));

  $('#timeline').addEventListener('input', e => sim.setT(parseFloat(e.target.value)));

  const playBtn = $('#btn-play');
  playBtn.addEventListener('click', () => {
    sim.playing = !sim.playing;
    playBtn.textContent = sim.playing ? 'Pause' : 'Play';
    if (sim.playing && sim.t >= TL.DUR) sim.setT(0);
  });

  $('#btn-restart').addEventListener('click', () => {
    sim.setT(0);
    sim.playing = false;
    playBtn.textContent = 'Play';
  });

  $('#speed').addEventListener('change', e => sim.setSpeed(parseFloat(e.target.value)));

  app.querySelectorAll('.viewbtn').forEach(b =>
    b.addEventListener('click', () => sim.setView(b.dataset.view)));
  $('#btn-cam-reset').addEventListener('click', () => sim.resetCamera());

  app.querySelectorAll('[data-layer]').forEach(cb =>
    cb.addEventListener('change', () => sim.setLayer(cb.dataset.layer, cb.checked)));

  app.querySelectorAll('input[name="slip"]').forEach(r =>
    r.addEventListener('change', () => sim.setSlipScenario(r.value)));

  app.querySelectorAll('[data-subduction]').forEach(cb =>
    cb.addEventListener('change', () => sim.setSubduction(cb.checked)));

  function showInfo(key) {
    const d = INFO[key];
    if (!d) return;
    $('#info-title').textContent = d.title;
    $('#info-body').innerHTML = d.body;
    $('#info-panel').classList.remove('hidden');
  }
  $('#info-close').addEventListener('click', () => $('#info-panel').classList.add('hidden'));
  sim.onPick = showInfo;

  $('#btn-systems').addEventListener('click', () => $('#systems-panel').classList.remove('hidden'));
  $('#systems-close').addEventListener('click', () => $('#systems-panel').classList.add('hidden'));
  $('#btn-compare').addEventListener('click', () => $('#compare-panel').classList.remove('hidden'));
  $('#compare-close').addEventListener('click', () => $('#compare-panel').classList.add('hidden'));
  $('#btn-sources').addEventListener('click', () => $('#sources-panel').classList.remove('hidden'));
  $('#sources-close').addEventListener('click', () => $('#sources-panel').classList.add('hidden'));
  $('#btn-help').addEventListener('click', () => $('#help-panel').classList.remove('hidden'));
  $('#help-close').addEventListener('click', () => $('#help-panel').classList.add('hidden'));

  const quizBody = $('#quiz-body');
  let quizIdx = 0, quizScore = 0;
  function renderQuiz() {
    if (quizIdx >= QUIZ.length) {
      quizBody.innerHTML = `<p>You answered ${quizScore} of ${QUIZ.length} correctly.</p>` +
        QUIZ.map(q => `<p><strong>${q.q}</strong><br/>${q.explain}</p>`).join('');
      return;
    }
    const q = QUIZ[quizIdx];
    quizBody.innerHTML = `<p class="quiz-q">${quizIdx + 1}. ${q.q}</p>` +
      q.options.map((o, i) => `<button class="quiz-opt" data-i="${i}">${o}</button>`).join('');
    quizBody.querySelectorAll('.quiz-opt').forEach(b =>
      b.addEventListener('click', () => {
        const i = parseInt(b.dataset.i, 10);
        if (i === q.correct) {
          quizScore++;
          b.classList.add('correct');
          quizBody.insertAdjacentHTML('beforeend', `<p class="feedback good">Correct! ${q.explain}</p>`);
        } else {
          b.classList.add('wrong');
          quizBody.insertAdjacentHTML('beforeend', `<p class="feedback bad">Not quite. ${q.explain}</p>`);
        }
        quizBody.querySelectorAll('.quiz-opt').forEach(x => (x.disabled = true));
        const next = document.createElement('button');
        next.className = 'quiz-next';
        next.textContent = quizIdx < QUIZ.length - 1 ? 'Next question' : 'See results';
        next.addEventListener('click', () => { quizIdx++; renderQuiz(); });
        quizBody.appendChild(next);
      }));
  }
  $('#btn-quiz').addEventListener('click', () => {
    quizIdx = 0; quizScore = 0; renderQuiz();
    $('#quiz-panel').classList.remove('hidden');
  });
  $('#quiz-close').addEventListener('click', () => $('#quiz-panel').classList.add('hidden'));

  $('#btn-menu').addEventListener('click', () => $('#left-panel').classList.toggle('open'));
}
