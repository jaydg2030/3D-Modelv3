import { INFO, QUIZ } from './info.js';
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
        <label class="scenario"><input type="radio" name="slip" value="historical" checked /> 2011 slip (up to ~50 m, published estimate)</label>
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
        <li><strong>Evidence types:</strong> GPS land-motion data, seafloor geodesy, seismometers, tide gauges, DART deep-ocean sensors, post-tsunami field surveys, and geological deposits from older tsunamis.</li>
      </ul>
      <p class="note">This 3D model is a teaching aid. Sizes, speeds, and wave shapes are simplified for visibility and are not a precise reconstruction.</p>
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
    locked: `<strong>Locked.</strong> The Pacific Plate creeps toward Japan at a few centimeters per year, but the shallow megathrust is stuck. Elastic strain builds like a compressed spring. <em>[published estimate]</em>`,
    rupture: `<strong>Rupture.</strong> The locked zone tears in about 3 minutes, releasing centuries of stored strain. The seafloor lurches upward and seismic waves race outward. <em>[measured: Mw 9.1, USGS]</em>`,
    tsunami: `<strong>Tsunami.</strong> The displaced seafloor pushes the whole ocean column upward, forming long low waves in deep water. Near the coast they slow, pile up, and flood inland. <em>[measured tide-gauge and survey data]</em>`,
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
