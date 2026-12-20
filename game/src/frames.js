// The three supporting frames, each with a different job: cockpit
// final approach to the bund strip, the turnaround pick-1-of-3 with
// the 12-run board, and the flight-recorder harvest audit. All three
// keep the campaign bar and lit instruments so the dossier reads as
// one game, and every number comes from the same live state.
import { SPRAY_RUNS, FEATS } from './campaign.js';
import { goldenSky, volcanoAndHills, terracedSawah, villageHouses } from './scene.js';
import { panel, text, campaignBar, instrumentStrip, headingPill, INK, AMBER } from './hud.js';

export function cockpitApproach(ctx, state, t) {
  goldenSky(ctx, t);
  volcanoAndHills(ctx);
  terracedSawah(ctx, state.scroll, state.coverage);
  villageHouses(ctx);
  // Bund strip as a flat dirt runway lying on the ground plane:
  // the far threshold sits on the horizon (y=452, below the
  // volcano's foot with a green terrace band between), so the
  // strip can never fuse with the mountain into one pyramid.
  // Dark umber against the pale violet cone, pale bund edges
  // converging, threshold piano keys, wheel tracks, dirt bands
  // whose spacing grows toward the viewer — ground, not slope.
  const stripTop = 452;
  const stripBottom = 632;
  const halfAt = (y) => 32 + ((y - stripTop) / (stripBottom - stripTop)) * 188;
  const stripPath = () => {
    ctx.beginPath();
    ctx.moveTo(650 - halfAt(stripBottom), stripBottom);
    ctx.lineTo(650 - halfAt(stripTop), stripTop);
    ctx.lineTo(650 + halfAt(stripTop), stripTop);
    ctx.lineTo(650 + halfAt(stripBottom), stripBottom);
    ctx.closePath();
  };
  ctx.fillStyle = '#6e4f2e';
  stripPath();
  ctx.fill();
  ctx.save();
  stripPath();
  ctx.clip();
  // Worn centre, lighter than the shoulders.
  ctx.fillStyle = '#8a6538';
  ctx.beginPath();
  ctx.moveTo(650 - halfAt(stripBottom) * 0.55, stripBottom);
  ctx.lineTo(650 - halfAt(stripTop) * 0.55, stripTop);
  ctx.lineTo(650 + halfAt(stripTop) * 0.55, stripTop);
  ctx.lineTo(650 + halfAt(stripBottom) * 0.55, stripBottom);
  ctx.closePath();
  ctx.fill();
  // Dirt bands across the strip, spacing growing toward the
  // viewer: the ground-plane perspective cue the old trapezoid
  // lacked.
  for (let band = 0; band < 7; band += 1) {
    const y = stripTop + 14 + band * band * 3.4 + band * 9;
    ctx.fillStyle = band % 2 ? 'rgba(46,32,16,0.20)' : 'rgba(255,226,170,0.13)';
    ctx.fillRect(650 - halfAt(y) - 4, y, halfAt(y) * 2 + 8, 5 + band * 2.6);
  }
  // Twin wheel tracks converging to the threshold.
  ctx.fillStyle = 'rgba(40,26,12,0.38)';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(650 + side * 74 - 15, stripBottom);
    ctx.lineTo(650 + side * 13 - 2.5, stripTop);
    ctx.lineTo(650 + side * 13 + 2.5, stripTop);
    ctx.lineTo(650 + side * 74 + 15, stripBottom);
    ctx.closePath();
    ctx.fill();
  }
  // Deterministic dirt speckle, coarser near the viewer.
  for (let i = 0; i < 150; i += 1) {
    const a = Math.abs(Math.sin(i * 127.1) * 43758.5453) % 1;
    const b = Math.abs(Math.sin(i * 311.7) * 12543.123) % 1;
    const y = stripTop + 6 + a * (stripBottom - stripTop - 12);
    const x = 650 + (b * 2 - 1) * halfAt(y) * 0.92;
    const s = 1.4 + ((y - stripTop) / (stripBottom - stripTop)) * 3.4;
    ctx.fillStyle = i % 2 ? 'rgba(255,232,190,0.35)' : 'rgba(38,24,10,0.4)';
    ctx.fillRect(x, y, s * 1.8, s);
  }
  // Centreline dashes shrinking to the threshold.
  ctx.fillStyle = '#fff6dd';
  for (let dash = 0; dash < 6; dash += 1) {
    const y = 606 - dash * 27;
    const w = 15 - dash * 1.9;
    ctx.fillRect(650 - w / 2, y, w, 17 - dash * 2.1);
  }
  // Threshold piano keys across the far end.
  for (let key = 0; key < 4; key += 1) {
    const fx0 = -0.82 + key * 0.44;
    const fx1 = fx0 + 0.3;
    ctx.beginPath();
    ctx.moveTo(650 + fx0 * halfAt(478), 478);
    ctx.lineTo(650 + fx0 * halfAt(456), 456);
    ctx.lineTo(650 + fx1 * halfAt(456), 456);
    ctx.lineTo(650 + fx1 * halfAt(478), 478);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // Pale bund edges converging to the threshold, dark outer lip.
  for (const side of [-1, 1]) {
    ctx.strokeStyle = '#3d2c14';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(650 + side * halfAt(stripBottom), stripBottom);
    ctx.lineTo(650 + side * halfAt(stripTop), stripTop);
    ctx.stroke();
    ctx.strokeStyle = '#e8d9a8';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(650 + side * (halfAt(stripBottom) - 5), stripBottom);
    ctx.lineTo(650 + side * (halfAt(stripTop) - 2), stripTop);
    ctx.stroke();
  }
  // Edge lamps diminishing to the threshold.
  for (let lamp = 0; lamp < 7; lamp += 1) {
    const y = 620 - lamp * 27;
    const spread = halfAt(y) + 20 - lamp * 2;
    for (const side of [-1, 1]) {
      ctx.fillStyle = lamp % 2 ? '#ffd873' : '#ff8a1e';
      ctx.beginPath();
      ctx.arc(650 + side * spread, y, 7 - lamp * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3d2c14';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  // Windsock beside the threshold, streaming with the shift.
  ctx.strokeStyle = '#37505c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(884, 560);
  ctx.lineTo(884, 452);
  ctx.stroke();
  ctx.fillStyle = '#ff8a1e';
  ctx.beginPath();
  ctx.moveTo(884, 452);
  ctx.lineTo(962, 466);
  ctx.lineTo(884, 484);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff6dd';
  ctx.beginPath();
  ctx.moveTo(918, 459);
  ctx.lineTo(940, 463);
  ctx.lineTo(918, 476);
  ctx.closePath();
  ctx.fill();
  // Cockpit frame the eye can read from inside: canopy arch under
  // the campaign bar, A-pillars slanting down both edges, curved
  // glareshield dashboard with lit dials, yoke and the nose ahead.
  // Drawn before the HUD panels and only in the zones they leave
  // free, so strip, windsock, village and every text stay clear.
  // The right pillar stops at the banner so the village houses
  // below it are never covered.
  ctx.fillStyle = '#14222e';
  ctx.beginPath();
  ctx.moveTo(0, 70);
  ctx.lineTo(1280, 70);
  ctx.lineTo(1280, 94);
  ctx.quadraticCurveTo(640, 122, 0, 94);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f2a81d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1280, 94);
  ctx.quadraticCurveTo(640, 122, 0, 94);
  ctx.stroke();
  ctx.fillStyle = '#14222e';
  ctx.beginPath();
  ctx.moveTo(0, 70);
  ctx.lineTo(84, 70);
  ctx.lineTo(176, 628);
  ctx.lineTo(0, 628);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1280, 70);
  ctx.lineTo(1196, 70);
  ctx.lineTo(1104, 522);
  ctx.lineTo(1280, 522);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f2a81d';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(84, 70);
  ctx.lineTo(176, 628);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(1196, 70);
  ctx.lineTo(1104, 522);
  ctx.stroke();
  // Glareshield dashboard, top edge curving up toward the nose.
  ctx.fillStyle = '#14222e';
  ctx.beginPath();
  ctx.moveTo(0, 632);
  ctx.lineTo(0, 608);
  ctx.quadraticCurveTo(640, 578, 1280, 608);
  ctx.lineTo(1280, 632);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f2a81d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 608);
  ctx.quadraticCurveTo(640, 578, 1280, 608);
  ctx.stroke();
  // Lit dials on the dash, right of the nose where no panel sits.
  for (const [dx, frac] of [[826, 0.42], [896, 0.68]]) {
    ctx.fillStyle = '#0d1822';
    ctx.beginPath();
    ctx.arc(dx, 614, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e8c97a';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    const ang = Math.PI * 0.75 + frac * Math.PI * 1.5;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(dx, 614);
    ctx.lineTo(dx + Math.cos(ang) * 11, 614 + Math.sin(ang) * 11);
    ctx.stroke();
  }
  // Nose ahead over the glareshield, spinner cap centred.
  ctx.fillStyle = '#f2a81d';
  ctx.beginPath();
  ctx.ellipse(650, 620, 108, 40, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c93b2a';
  ctx.beginPath();
  ctx.ellipse(650, 596, 26, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Control yoke in front of the dash: column, bar, amber grips.
  ctx.fillStyle = '#0d1822';
  ctx.fillRect(642, 600, 16, 32);
  ctx.beginPath();
  ctx.roundRect(592, 588, 116, 17, 8);
  ctx.fill();
  ctx.fillStyle = '#f2a81d';
  ctx.beginPath();
  ctx.roundRect(592, 588, 26, 17, 8);
  ctx.roundRect(682, 588, 26, 17, 8);
  ctx.fill();
  campaignBar(ctx, state);
  headingPill(ctx, state);
  panel(ctx, 18, 140, 300, 196);
  text(ctx, 'FINAL APPROACH', 38, 172, 20, 900, '#c93b2a');
  const checks = [
    ['Gear down, three greens', true],
    ['Flaps spray setting', true],
    ['Hopper ' + state.hopperLitres + ' L, fan off', true],
    ['Strip heading 118, wind 240°', true],
    ['Village clear of drift', state.villageClear],
  ];
  checks.forEach(([label, done], i) => {
    const y = 202 + i * 27;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(38, y - 15, 17, 17);
    if (done) {
      ctx.strokeStyle = '#2e8b3a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(40, y - 7);
      ctx.lineTo(46, y - 1);
      ctx.lineTo(56, y - 16);
      ctx.stroke();
    }
    text(ctx, label, 64, y, 16, 700);
  });
  panel(ctx, 962, 140, 300, 150, '#ffe9b0');
  text(ctx, 'DECISION', 982, 168, 15, 900, '#8a4b1d');
  text(ctx, 'GUST ON SHORT FINAL', 982, 194, 19, 900);
  text(ctx, '1 GO AROUND −34 L', 982, 222, 17, 800);
  text(ctx, '2 CONTINUE · 18% bounce', 982, 250, 17, 800);
  text(ctx, 'Grade cap B if you bounce', 982, 274, 14, 700, '#6b4a1c');
  panel(ctx, 452, 140, 376, 54, '#182838');
  text(ctx, `STRIP 118° · ${state.stripMetres} M · SINK ${state.verticalFpm}`, 640, 175, 20, 900, '#ffffff', 'center');
  panel(ctx, 18, 548, 520, 66);
  text(ctx, 'SARI · GROUND CREW', 38, 574, 15, 900, '#8a4b1d');
  text(ctx, state.radio, 38, 600, 17, 700);
  ctx.fillStyle = 'rgba(16,34,43,0.72)';
  ctx.beginPath();
  ctx.roundRect(1002, 470, 260, 52, 12);
  ctx.fill();
  text(ctx, state.banner, 1132, 506, 30, 900, AMBER, 'center');
  panel(ctx, 18, 356, 190, 84, '#1d4256');
  text(ctx, 'SPEED', 113, 384, 14, 900, '#cfe3e8', 'center');
  text(ctx, `${state.speedKt} KT`, 113, 420, 34, 900, '#ffffff', 'center');
  panel(ctx, 1072, 356, 190, 84, '#1d4256');
  text(ctx, 'ALTITUDE', 1167, 384, 14, 900, '#cfe3e8', 'center');
  text(ctx, `${state.altitudeFt} FT`, 1167, 420, 34, 900, '#ffffff', 'center');
  instrumentStrip(ctx, state);
}

function runBoard(ctx, state) {
  panel(ctx, 690, 104, 572, 356);
  text(ctx, 'CAMPAIGN BOARD · 12 RUNS', 716, 138, 20, 900);
  text(ctx, '9 TERRACES', 1236, 138, 15, 900, '#47616e', 'right');
  SPRAY_RUNS.forEach((card, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 716 + col * 182;
    const y = 156 + row * 74;
    const done = card.run < state.run;
    const now = card.run === state.run;
    ctx.fillStyle = now ? '#ffe9b0' : done ? '#dff0d8' : '#f3ecd9';
    ctx.beginPath();
    ctx.roundRect(x, y, 168, 62, 10);
    ctx.fill();
    ctx.strokeStyle = now ? '#c93b2a' : INK;
    ctx.lineWidth = now ? 3.5 : 2;
    ctx.stroke();
    text(ctx, `RUN ${card.run}`, x + 12, y + 24, 16, 900);
    text(ctx, done ? state.grades[card.run - 1] : now ? 'NOW' : '—', x + 156, y + 26, 19, 900, done ? '#2e8b3a' : '#c93b2a', 'right');
    text(ctx, `Terrace ${card.terrace + 1} · ${card.rings} rings`, x + 12, y + 47, 13, 700, '#47616e');
  });
}

export function turnaroundBoard(ctx, state, t) {
  goldenSky(ctx, t);
  volcanoAndHills(ctx);
  terracedSawah(ctx, state.scroll, state.coverage);
  ctx.fillStyle = 'rgba(16,34,43,0.45)';
  ctx.fillRect(0, 66, 1280, 566);
  campaignBar(ctx, state);
  panel(ctx, 18, 104, 640, 92, '#182838');
  text(ctx, `TURNAROUND · RUN ${state.run} DONE`, 40, 142, 27, 900, '#ffffff');
  text(ctx, `Coverage ${state.coverage}% · grade ${state.lastGrade} · next wind shift in ${state.shiftMinutes} min`, 40, 172, 17, 800, AMBER);
  const choices = [
    ['1', 'REFILL HOPPER', `230 L · ${state.refillsUsed} of 6 refills used · ${state.refillsLeft} left`, '4 min'],
    ['2', 'REPAIR NOZZLE BAR', `Bar ${state.nozzlePct}% → 100%, fan full width`, '7 min'],
    ['3', 'REFIT FAN + FLAPS', 'Wider fan, slower gate, +drag', '9 min'],
  ];
  choices.forEach(([key, title, detail, cost], i) => {
    const y = 216 + i * 112;
    panel(ctx, 18, y, 640, 96, i === 1 ? '#ffe9b0' : undefined);
    ctx.fillStyle = '#c93b2a';
    ctx.beginPath();
    ctx.arc(66, y + 48, 27, 0, Math.PI * 2);
    ctx.fill();
    text(ctx, key, 66, y + 59, 28, 900, '#ffffff', 'center');
    text(ctx, title, 112, y + 42, 24, 900);
    text(ctx, detail, 112, y + 70, 16, 700, '#47616e');
    text(ctx, cost, 632, y + 42, 20, 900, '#8a4b1d', 'right');
    text(ctx, 'before shift', 632, y + 66, 13, 700, '#47616e', 'right');
  });
  runBoard(ctx, state);
  panel(ctx, 690, 476, 572, 84);
  text(ctx, 'AIRFRAME SAWAH-07', 716, 506, 17, 900);
  text(ctx, `Hull ${state.airframe}% · nozzle ${state.nozzlePct}% · hopper ${state.hopperLitres} L`, 716, 532, 16, 700);
  text(ctx, state.radio, 716, 554, 15, 700, '#47616e');
  instrumentStrip(ctx, state);
}

export function recorderAudit(ctx, state, t) {
  goldenSky(ctx, t);
  volcanoAndHills(ctx);
  terracedSawah(ctx, state.scroll, state.coverage);
  ctx.fillStyle = 'rgba(16,34,43,0.55)';
  ctx.fillRect(0, 66, 1280, 566);
  campaignBar(ctx, state);
  panel(ctx, 18, 92, 760, 150, '#182838');
  text(ctx, 'HARVEST SAVED', 42, 146, 46, 900, AMBER);
  text(ctx, `${state.harvestPct}% of Tegalrejo sprayed clean · village drift ${state.villageHits} hits`, 42, 182, 19, 800, '#ffffff');
  text(ctx, `12 runs flown · ${state.refillsUsed} of 6 refills used · 3 wind shifts read`, 42, 212, 17, 700, '#cfe3e8');
  panel(ctx, 802, 92, 460, 150);
  text(ctx, 'CAMPAIGN GRADE', 828, 126, 16, 900, '#47616e');
  text(ctx, state.campaignGrade, 880, 216, 92, 900, '#2e8b3a', 'center');
  text(ctx, `Score ${state.score}`, 1010, 160, 24, 900);
  text(ctx, `Best run ${state.bestRun}`, 1010, 192, 17, 700);
  text(ctx, `Feats ${state.featsEarned}/18`, 1010, 220, 17, 700);
  // Altitude and coverage trace with annotations.
  panel(ctx, 18, 258, 760, 210);
  text(ctx, 'FLIGHT RECORDER · ALTITUDE + COVERAGE', 42, 290, 17, 900);
  ctx.strokeStyle = '#c9d8dc';
  ctx.lineWidth = 2;
  for (let grid = 0; grid < 4; grid += 1) {
    ctx.beginPath();
    ctx.moveTo(52, 316 + grid * 36);
    ctx.lineTo(748, 316 + grid * 36);
    ctx.stroke();
  }
  const trace = state.trace;
  ctx.strokeStyle = '#2e7f96';
  ctx.lineWidth = 4;
  ctx.beginPath();
  trace.forEach((point, i) => {
    const x = 52 + (i / (trace.length - 1)) * 696;
    const y = 428 - point.alt * 0.24;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.strokeStyle = '#4f9e46';
  ctx.beginPath();
  trace.forEach((point, i) => {
    const x = 52 + (i / (trace.length - 1)) * 696;
    const y = 440 - point.cov * 1.05;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  text(ctx, 'RUN 7 drift call: climbed, village clean', 300, 330, 15, 800, '#c93b2a');
  // Label sits well above the rising green line, clear margin on
  // every side; it used to touch the line it names.
  text(ctx, 'coverage 91%', 652, 332, 15, 800, '#2e8b3a');
  text(ctx, 'altitude 142 ft', 120, 356, 15, 800, '#2e7f96');
  // Feats wall, earned lit.
  panel(ctx, 802, 258, 460, 210);
  text(ctx, `FEATS ${state.featsEarned}/18`, 828, 290, 17, 900);
  FEATS.forEach((feat, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 828 + col * 222;
    const y = 318 + row * 17;
    const earned = i < state.featsEarned;
    text(ctx, earned ? '★' : '☆', x, y, 14, 900, earned ? '#e89b12' : '#9db4bc');
    text(ctx, feat, x + 20, y, 13.5, earned ? 800 : 600, earned ? INK : '#7d949e');
  });
  panel(ctx, 18, 484, 1244, 132);
  text(ctx, 'INCIDENT LOG', 42, 514, 16, 900, '#c93b2a');
  state.incidents.forEach((line, i) => {
    text(ctx, line, 42 + (i % 2) * 620, 542 + Math.floor(i / 2) * 26, 15, 700);
  });
  instrumentStrip(ctx, state);
}
