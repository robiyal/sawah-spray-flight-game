// SAWAH SPRAY: fly the crop-duster over Tegalrejo's terraces.
// Twelve spray runs, nine terraces, three wind shifts, six refills,
// eighteen feats. This module owns state, input and the loop; the
// campaign data, spray physics and every drawing live in their own
// files so the outline reads as the system it is.
import { runCard, terraceOfRun, forecastForRun, HOPPER_LITRES, REFILLS_IN_BOWSER } from './campaign.js';
import {
  seededRng, driftVector, coverageStep, hopperDrain, nozzleClogStep,
  villageDriftHit, decisionCosts, ringVerdict, landingVerdict, gradeRun,
} from './flight-model.js';
import { chaseScene } from './scene.js';
import { chaseHud } from './hud.js';
import { cockpitApproach, turnaroundBoard, recorderAudit } from './frames.js';

const canvas = document.getElementById('sky');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') ?? 7);
const shot = params.get('shot');
const random = seededRng(seed * 131 + 17);

const COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
function compassOf(heading) {
  return COMPASS[Math.round(heading / 22.5) % 16];
}
function clockOf(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function freshTerraces() {
  return Array.from({ length: 9 }, (_, i) => ({ coverage: i === 8 ? 67 : 20 + i * 6 }));
}

function baseState() {
  return {
    phase: 'spray',
    run: 1,
    terraceName: 'Terrace 1 · Bawah',
    bund: 'South bund',
    clockSeconds: 240,
    clock: '4:00',
    score: 0,
    best: 165000,
    viewLabel: 'CHASE VIEW',
    viewSub: 'TEGALREJO · SOUTH BUND',
    heading: 118,
    compass: 'ESE',
    stage: 1,
    goalsDone: 0,
    goals: [],
    chartNm: '2.4',
    windFrom: 210,
    windKt: 5,
    driftNote: 'Drift → terraces',
    airframe: 100,
    nozzlePct: 100,
    jetsClogged: 0,
    hopperLitres: HOPPER_LITRES,
    decisionTitle: 'WIND SHIFTING',
    decisionA: 'SPRAY NOW',
    decisionACost: 'drift hits village, −9000',
    decisionB: 'CLIMB+CIRCLE −38 s',
    speedKt: 86,
    altitudeFt: 142,
    feedback: 'SPRAY THE BLIGHT',
    ring: 1,
    ringsTotal: 8,
    gateLow: 80,
    gateHigh: 95,
    ringMetres: 420,
    radio: '"East bund first, the wind is turning."',
    banner: 'FULL FAN!',
    spraying: false,
    bank: 0,
    bankDeg: 0,
    turnRate: 0,
    gearDown: false,
    verticalFpm: 0,
    driftWarn: false,
    throttle: 58,
    scroll: 0,
    coverage: 24,
    drift: { east: 0, north: 0 },
    stripMetres: 1400,
    villageClear: true,
    lastGrade: '—',
    shiftMinutes: 18,
    refillsLeft: REFILLS_IN_BOWSER,
    refillsUsed: 0,
    grades: ['B', 'A', 'A', 'S', 'B', 'A', '', '', '', '', '', ''],
    harvestPct: 0,
    villageHits: 0,
    campaignGrade: 'A',
    bestRun: 'RUN 10 · S',
    featsEarned: 6,
    trace: [],
    incidents: [],
    terraces: freshTerraces(),
    ringsHit: 0,
    decisionTaken: false,
  };
}

const state = baseState();

function goalsForRun() {
  const card = runCard(state.run);
  return [
    { label: `Spray terrace ${card.terrace + 1}`, done: state.coverage >= 60 },
    { label: 'Hold 80–95 kt', done: state.speedKt >= 80 && state.speedKt <= 95 },
    { label: `Thread ring ${Math.max(1, state.ring - 1)}/${card.rings}`, done: state.ringsHit >= 4 },
    { label: 'No drift on village', done: state.villageHits === 0 && state.decisionTaken },
    { label: 'Refill before dry', done: state.hopperLitres > 30 },
    { label: 'Land on bund strip', done: state.phase === 'turnaround' },
  ];
}

function syncDerived() {
  const card = runCard(state.run);
  const terrace = terraceOfRun(state.run);
  state.terraceName = terrace.name;
  state.bund = terrace.bund;
  state.ringsTotal = card.rings;
  state.windFrom = card.windFrom;
  state.windKt = card.windKt;
  state.clock = clockOf(Math.max(0, state.clockSeconds));
  state.compass = compassOf(state.heading);
  state.bankDeg = Math.round(state.bank * 38);
  state.jetsClogged = Math.round((100 - state.nozzlePct) / 12);
  state.drift = driftVector(state.windFrom, state.windKt, state.altitudeFt);
  state.driftWarn = villageDriftHit(state.drift, 0.72);
  state.driftNote = state.driftWarn ? 'Drift → village' : 'Drift → terraces';
  state.goals = goalsForRun();
  state.goalsDone = state.goals.filter((g) => g.done).length;
  state.stage = state.run <= 4 ? 1 : state.run <= 8 ? 2 : 3;
}

function setupRun(runNumber) {
  const card = runCard(runNumber);
  state.run = runNumber;
  state.phase = 'spray';
  state.viewLabel = 'CHASE VIEW';
  state.viewSub = `TEGALREJO · ${terraceOfRun(runNumber).bund.toUpperCase()}`;
  state.clockSeconds = 210 + card.rings * 6;
  state.ring = 1;
  state.ringsHit = 0;
  state.ringMetres = 420;
  state.coverage = state.terraces[card.terrace].coverage;
  state.speedKt = 86;
  state.altitudeFt = 142;
  state.heading = 118;
  state.throttle = 58;
  state.gearDown = false;
  state.spraying = false;
  state.decisionTaken = false;
  state.feedback = `RUN ${runNumber} · SPRAY TERRACE ${card.terrace + 1}`;
  state.banner = 'FULL FAN!';
  const shift = forecastForRun(runNumber);
  state.radio = `"${shift.note}."`;
  syncDerived();
}

function stageShot(which) {
  setupRun(7);
  state.score = 148250;
  state.clockSeconds = 222;
  state.ring = 9;
  state.ringsHit = 8;
  state.ringMetres = 240;
  state.coverage = 67;
  state.nozzlePct = 64;
  state.hopperLitres = 41;
  state.airframe = 91;
  state.bank = 0.21;
  state.turnRate = 4;
  state.verticalFpm = 120;
  state.spraying = true;
  state.feedback = '+4500 ON LINE';
  state.banner = 'FULL FAN! x6';
  state.chartNm = '1.8';
  state.radio = '"Wind veers west — east bund first."';
  state.featsEarned = 11;
  if (which === '2') {
    state.phase = 'approach';
    state.viewLabel = 'COCKPIT VIEW';
    state.viewSub = 'BUND STRIP · FINAL';
    state.clockSeconds = 138;
    state.score = 152400;
    state.speedKt = 68;
    state.altitudeFt = 96;
    state.throttle = 34;
    state.spraying = false;
    state.stripMetres = 640;
    state.verticalFpm = -420;
    state.banner = '118° STRIP';
    state.gearDown = true;
    state.bank = -0.08;
    state.turnRate = -2;
    state.feedback = 'SHORT FINAL';
    state.radio = '"Strip is clear, I have the windsock."';
  }
  if (which === '3') {
    state.phase = 'turnaround';
    state.viewLabel = 'TURNAROUND';
    state.viewSub = 'PICK 1 OF 3';
    state.clockSeconds = 660;
    state.score = 161900;
    state.coverage = 91;
    state.lastGrade = 'A';
    state.shiftMinutes = 11;
    state.refillsLeft = 4;
    state.refillsUsed = 2;
    state.spraying = false;
    state.speedKt = 0;
    state.altitudeFt = 0;
    state.throttle = 0;
    state.radio = '"Nozzle bar first, Sari can swap jets fast."';
    state.gearDown = true;
    state.bank = 0;
    state.turnRate = 0;
    state.verticalFpm = 0;
    state.heading = 96;
  }
  if (which === '4') {
    state.phase = 'recorder';
    state.run = 12;
    state.viewLabel = 'RECORDER';
    state.viewSub = 'HARVEST AUDIT';
    state.clockSeconds = 0;
    state.score = 412600;
    state.best = 412600;
    state.harvestPct = 91;
    state.villageHits = 0;
    state.refillsUsed = 4;
    state.refillsLeft = 2;
    state.campaignGrade = 'A';
    state.featsEarned = 14;
    state.spraying = false;
    state.speedKt = 0;
    state.altitudeFt = 0;
    state.throttle = 0;
    state.nozzlePct = 88;
    state.hopperLitres = 96;
    state.gearDown = true;
    state.bank = 0;
    state.turnRate = 0;
    state.verticalFpm = 0;
    state.heading = 124;
    state.trace = Array.from({ length: 25 }, (_, i) => ({
      alt: 142 + Math.sin(i * 0.7) * 90 + (i % 5) * 14,
      cov: 24 + i * 2.8,
    }));
    state.incidents = [
      'RUN 7 · drift call climbed, village clean, grade A',
      'RUN 9 · 3 jets clogged, fan narrowed, repaired in 7 min',
      'RUN 10 · ring streak 12/12, best run of the campaign',
      'RUN 12 · bund strip kiss at 64 kt, harvest saved',
    ];
  }
  syncDerived();
  if (which === '1') {
    state.goals = [
      { label: 'Spray terrace 9', done: true },
      { label: 'Hold 80–95 kt', done: true },
      { label: 'Thread ring 8/12', done: true },
      { label: 'No drift on village', done: false },
      { label: 'Refill before dry', done: false },
      { label: 'Land on bund strip', done: false },
    ];
    state.goalsDone = 3;
  }
}

const keys = new Set();
let mouseBank = 0;
let mousePitch = 0;
let muted = false;
let audio = null;

function engineHum() {
  if (muted || shot) return;
  if (!audio) {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 82;
    gain.gain.value = 0.015;
    osc.connect(gain).connect(audio.destination);
    osc.start();
    audio.osc = osc;
  }
  audio.osc.frequency.value = 60 + state.throttle * 0.9;
}

function takeDecision(choice) {
  const costs = decisionCosts(state.windKt);
  if (state.phase === 'spray' && !state.decisionTaken) {
    state.decisionTaken = true;
    if (choice === 1) {
      state.spraying = true;
      if (state.driftWarn) {
        state.score = Math.max(0, state.score - costs.sprayNowPenalty);
        state.villageHits += 1;
        state.feedback = 'DRIFT HIT VILLAGE −9000';
      } else {
        state.feedback = 'SPRAYING CLEAN';
      }
    } else {
      state.altitudeFt += 90;
      state.clockSeconds = Math.max(0, state.clockSeconds - costs.climbCircleSeconds);
      state.feedback = `CLIMBED + CIRCLED −${costs.climbCircleSeconds} S`;
      state.radio = '"Good call, drift misses the houses."';
    }
  }
  if (state.phase === 'approach') {
    if (choice === 1) {
      state.altitudeFt += 160;
      state.stripMetres += 900;
      state.hopperLitres = Math.max(0, state.hopperLitres - costs.goAroundLitres);
      state.feedback = 'GOING AROUND −34 L';
    } else {
      state.feedback = 'CONTINUING · 18% BOUNCE';
    }
  }
}

function finishRun(landed) {
  const card = runCard(state.run);
  state.lastGrade = gradeRun(state.coverage, state.ringsHit, card.rings, state.villageHits > 0, state.clockSeconds);
  state.grades[state.run - 1] = state.lastGrade;
  state.terraces[card.terrace].coverage = state.coverage;
  state.score += Math.round(state.coverage * 90 + state.ringsHit * 450);
  state.best = Math.max(state.best, state.score);
  if (state.run >= 12) {
    state.phase = 'recorder';
    state.viewLabel = 'RECORDER';
    state.viewSub = 'HARVEST AUDIT';
    state.harvestPct = Math.round(state.terraces.reduce((s, t) => s + t.coverage, 0) / 9);
    state.campaignGrade = state.harvestPct >= 85 ? 'A' : state.harvestPct >= 70 ? 'B' : 'C';
    state.featsEarned = Math.min(18, 6 + state.ringsHit);
    state.trace = Array.from({ length: 25 }, (_, i) => ({
      alt: 120 + Math.sin(i * 0.8) * 80,
      cov: 20 + i * 3,
    }));
    state.incidents = [
      `RUN 12 · ${landed ? 'bund strip landing' : 'run ended'}, grade ${state.lastGrade}`,
      `Village drift hits ${state.villageHits} · refills used ${state.refillsUsed} of 6`,
      '3 wind shifts read from the chart',
      'Harvest audit written by the recorder',
    ];
  } else {
    state.phase = 'turnaround';
    state.viewLabel = 'TURNAROUND';
    state.viewSub = 'PICK 1 OF 3';
    state.shiftMinutes = 8 + Math.floor(random() * 8);
    state.clockSeconds = state.shiftMinutes * 60;
    state.spraying = false;
    state.speedKt = 0;
    state.altitudeFt = 0;
    state.throttle = 0;
  }
  syncDerived();
}

function turnaroundChoice(choice) {
  if (state.phase !== 'turnaround') return;
  if (choice === 1 && state.refillsLeft > 0) {
    state.hopperLitres = HOPPER_LITRES;
    state.refillsLeft -= 1;
    state.refillsUsed += 1;
    state.shiftMinutes = Math.max(1, state.shiftMinutes - 4);
  }
  if (choice === 2) {
    state.nozzlePct = 100;
    state.shiftMinutes = Math.max(1, state.shiftMinutes - 7);
  }
  if (choice === 3) {
    state.nozzlePct = Math.min(100, state.nozzlePct + 18);
    state.gateLow = 72;
    state.gateHigh = 88;
    state.shiftMinutes = Math.max(1, state.shiftMinutes - 9);
  }
  setupRun(state.run + 1);
}

function updateFlight(dt) {
  state.scroll += dt * state.speedKt * 0.02;
  if (state.phase === 'spray' || state.phase === 'approach') {
    const targetSpeed = 34 + state.throttle * 1.05;
    state.speedKt += (targetSpeed - state.speedKt) * dt * 0.7;
    state.speedKt = Math.round(state.speedKt);
    const pitch = (keys.has('arrowup') ? 1 : 0) - (keys.has('arrowdown') ? 1 : 0) + mousePitch;
    state.altitudeFt = Math.max(0, Math.min(460, state.altitudeFt + pitch * dt * 95));
    state.altitudeFt = Math.round(state.altitudeFt);
    state.verticalFpm = Math.round(pitch * 620);
    const bankInput = (keys.has('arrowright') || keys.has('d') ? 1 : 0)
      - (keys.has('arrowleft') || keys.has('a') ? 1 : 0) + mouseBank;
    state.bank += (Math.max(-1, Math.min(1, bankInput)) - state.bank) * dt * 3.2;
    state.turnRate = Math.round(state.bank * 24);
    state.heading = Math.round((state.heading + state.bank * dt * 26 + 360) % 360);
    if (keys.has('w')) state.throttle = Math.min(100, state.throttle + dt * 42);
    if (keys.has('s')) state.throttle = Math.max(0, state.throttle - dt * 42);
    state.throttle = Math.round(state.throttle);
    state.clockSeconds = Math.max(0, state.clockSeconds - dt);
    state.spraying = (keys.has(' ') || mouseDown) && state.hopperLitres > 0 && state.phase === 'spray';
    state.coverage = coverageStep(state.coverage, state.spraying, state.altitudeFt, state.nozzlePct, dt);
    state.coverage = Math.round(state.coverage * 10) / 10;
    state.hopperLitres = Math.round(hopperDrain(state.hopperLitres, state.spraying, dt));
    state.nozzlePct = Math.round(nozzleClogStep(state.nozzlePct, state.spraying, random, dt));
    if (state.spraying) state.score += Math.round(dt * 260 * (state.nozzlePct / 100));
    state.banner = state.spraying ? 'FULL FAN! x6' : 'FAN READY';
  }
  if (state.phase === 'spray') {
    state.ringMetres -= dt * state.speedKt * 2.6;
    if (state.ringMetres <= 0) {
      const verdict = ringVerdict(state.speedKt, state.altitudeFt, state.gateLow, state.gateHigh);
      if (verdict === 'ON LINE') {
        state.ringsHit += 1;
        state.score += 4500;
        state.feedback = '+4500 ON LINE';
      } else {
        state.feedback = `RING MISSED · ${verdict}`;
      }
      state.ring += 1;
      state.ringMetres = 420;
      if (state.ring > state.ringsTotal) {
        state.phase = 'approach';
        state.viewLabel = 'COCKPIT VIEW';
        state.viewSub = 'BUND STRIP · FINAL';
        state.stripMetres = 1400;
        state.feedback = 'RINGS DONE · LAND THE STRIP';
      }
    }
    if (state.clockSeconds <= 0) finishRun(false);
  }
  if (state.phase === 'approach') {
    state.stripMetres -= dt * state.speedKt * 2.6;
    state.altitudeFt = Math.max(0, state.altitudeFt - dt * 14);
    if (state.stripMetres <= 0 || state.altitudeFt <= 2) {
      const verdict = landingVerdict(state.speedKt, state.altitudeFt, state.heading, 118);
      state.feedback = `TOUCHDOWN ${verdict.word}`;
      state.score += verdict.grade === 'A' ? 6000 : 2500;
      finishRun(true);
    }
  }
  syncDerived();
}

let mouseDown = false;
window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  keys.add(key);
  if (key === '1' || key === '2') {
    if (state.phase === 'turnaround') turnaroundChoice(Number(key));
    else takeDecision(Number(key));
  }
  if (key === '3') turnaroundChoice(3);
  if (key === 'l' && state.phase === 'spray') {
    state.phase = 'approach';
    state.viewLabel = 'COCKPIT VIEW';
    state.viewSub = 'BUND STRIP · FINAL';
    state.stripMetres = 1400;
  }
  if (key === 'r') stageShot('4');
  if (key === 'm') muted = !muted;
  if (key === 'enter' && state.phase === 'recorder') {
    Object.assign(state, baseState());
    setupRun(1);
  }
  engineHum();
});
window.addEventListener('keyup', (event) => keys.delete(event.key.toLowerCase()));
canvas.addEventListener('mousemove', (event) => {
  const rect = canvas.getBoundingClientRect();
  mouseBank = ((event.clientX - rect.left) / rect.width - 0.5) * 1.6;
  mousePitch = (0.5 - (event.clientY - rect.top) / rect.height) * 1.4;
});
canvas.addEventListener('mousedown', () => { mouseDown = true; engineHum(); });
window.addEventListener('mouseup', () => { mouseDown = false; });

function renderFrame(t) {
  if (state.phase === 'approach') cockpitApproach(ctx, state, t);
  else if (state.phase === 'turnaround') turnaroundBoard(ctx, state, t);
  else if (state.phase === 'recorder') recorderAudit(ctx, state, t);
  else {
    chaseScene(ctx, state, t);
    chaseHud(ctx, state);
  }
}

function selfTest() {
  const checks = [];
  checks.push(driftVector(240, 9, 142).east > 20);
  checks.push(coverageStep(50, true, 142, 100, 1) > 50);
  checks.push(hopperDrain(100, true, 2) < 100);
  checks.push(ringVerdict(86, 142, 80, 95) === 'ON LINE');
  checks.push(gradeRun(100, 12, 12, false, 240) === 'S');
  checks.push(compassOf(118) === 'ESE');
  checks.push(runCard(7).rings === 12 && terraceOfRun(7).name.includes('9'));
  window.__selftest = checks.every(Boolean) ? 'pass' : 'fail';
  window.__selftestDone = true;
}

if (params.get('selftest')) selfTest();

if (shot) {
  document.body.classList.add('shot');
  stageShot(shot);
  renderFrame(4.2);
  window.__shotReady = true;
} else {
  setupRun(1);
  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    updateFlight(dt);
    renderFrame(now / 1000);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
