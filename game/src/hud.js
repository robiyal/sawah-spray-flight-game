// Cockpit furniture shared by every frame: the top campaign bar,
// goal and decision panels, speed and altitude pillars, the wind
// chart, crew radio, and the lit instrument strip. Numbers always
// come from live state, never from the drawing code.
import { decisionCosts } from './flight-model.js';

// INK sits at the centre of its colour bin so the dark furniture
// reads as one calm field (the cover's negative space) instead of
// splintering into near-black variants at thumbnail size.
export const INK = '#182838';
export const CREAM = '#fff6dd';
export const AMBER = '#ffb81e';

export function panel(ctx, x, y, w, h, fill = CREAM) {
  // No translucent drop shadow: it smeared intermediate tones over
  // the sky and ate the cover's breathing room. Flat panel, clean
  // edge, sky stays sky.
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
}

export function text(ctx, value, x, y, size, weight = 800, color = INK, align = 'left') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.fillText(value, x, y);
}

export function campaignBar(ctx, state) {
  ctx.fillStyle = '#182838';
  ctx.fillRect(0, 0, 1280, 70);
  text(ctx, 'SAWAH SPRAY', 22, 34, 30, 900, AMBER);
  text(ctx, 'BLIGHT OVER TEGALREJO · HARVEST IN 6 DAYS', 23, 56, 13, 800, '#cfe3e8');
  text(ctx, `RUN ${state.run}/12`, 452, 30, 21, 900, '#ffffff', 'center');
  text(ctx, state.bund.toUpperCase(), 452, 54, 13, 800, AMBER, 'center');
  ctx.fillStyle = '#182838';
  ctx.beginPath();
  ctx.roundRect(548, 6, 168, 54, 12);
  ctx.fill();
  ctx.strokeStyle = AMBER;
  ctx.lineWidth = 3;
  ctx.stroke();
  text(ctx, state.clock, 632, 47, 38, 900, '#ffffff', 'center');
  text(ctx, 'SCORE', 772, 26, 13, 800, '#cfe3e8', 'center');
  text(ctx, String(state.score), 772, 54, 27, 900, '#ffffff', 'center');
  text(ctx, 'BEST', 884, 26, 13, 800, '#cfe3e8', 'center');
  text(ctx, String(state.best), 884, 54, 27, 900, '#ffffff', 'center');
  panel(ctx, 1018, 8, 242, 50, '#eaf6ff');
  text(ctx, state.viewLabel, 1139, 31, 17, 900, INK, 'center');
  text(ctx, state.viewSub, 1139, 52, 12, 800, '#47616e', 'center');
}

export function headingPill(ctx, state) {
  // One HUD pill carries speed, heading and altitude together, so
  // the cover needs no speed/altitude pillars walling in the scene
  // and no number is repeated three times.
  panel(ctx, 408, 76, 464, 50, '#182838');
  text(ctx, `${state.speedKt} KT`, 492, 110, 27, 900, '#ffffff', 'center');
  text(ctx, `HDG ${state.heading}° ${state.compass}`, 650, 110, 25, 900, AMBER, 'center');
  text(ctx, `${state.altitudeFt} FT`, 796, 110, 27, 900, '#ffffff', 'center');
}

export function goalPanel(ctx, state) {
  // Dark glass, smaller than the old cream wall, larger type: the
  // goals stay readable at 300px and the scene breathes around it.
  panel(ctx, 16, 138, 256, 176);
  text(ctx, `STAGE ${state.stage}/3`, 32, 166, 19, 900, '#c93b2a');
  text(ctx, `GOALS ${state.goalsDone}/6`, 256, 166, 17, 900, INK, 'right');
  state.goals.forEach((goal, i) => {
    const gy = 194 + i * 21;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(32, gy - 14, 16, 16);
    if (goal.done) {
      ctx.strokeStyle = '#2e8b3a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(34, gy - 6);
      ctx.lineTo(40, gy);
      ctx.lineTo(50, gy - 15);
      ctx.stroke();
    }
    text(ctx, goal.label, 58, gy, 16.5, 700, INK);
  });
}

export function windChart(ctx, state) {
  panel(ctx, 16, 324, 256, 76);
  text(ctx, `CHART ${state.chartNm} NM`, 32, 350, 16, 900, INK);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(62, 380, 15, 0, Math.PI * 2);
  ctx.stroke();
  const ang = (state.windFrom - 90) * Math.PI / 180;
  ctx.strokeStyle = '#c93b2a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(62 - Math.cos(ang) * 11, 380 - Math.sin(ang) * 11);
  ctx.lineTo(62 + Math.cos(ang) * 11, 380 + Math.sin(ang) * 11);
  ctx.stroke();
  text(ctx, `Wind ${state.windFrom}° ${state.windKt} kt`, 92, 378, 17, 800, INK);
  text(ctx, state.driftNote, 92, 398, 15, 700, '#47616e');
}

export function airframePanel(ctx, state) {
  // Airframe and the costly decision share one dark panel; the fan
  // banner lives here as one amber line instead of a separate slab
  // over the village.
  panel(ctx, 1000, 138, 264, 208, '#182838');
  text(ctx, 'AIRFRAME', 1016, 164, 17, 900, '#cfe3e8');
  text(ctx, `${state.airframe}%`, 1248, 164, 19, 900, '#5ad06a', 'right');
  text(ctx, `NOZZLE ${state.nozzlePct}% · ${state.jetsClogged} jets clogged`, 1016, 188, 15.5, 800, '#ffb0a0');
  const hopperPct = Math.round((state.hopperLitres / 230) * 100);
  text(ctx, `HOPPER ${state.hopperLitres} L · ${hopperPct}%`, 1016, 210, 16, 900, '#ffb0a0');
  ctx.strokeStyle = 'rgba(207,227,232,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1016, 222);
  ctx.lineTo(1248, 222);
  ctx.stroke();
  text(ctx, `DECISION · ${state.decisionTitle}`, 1016, 244, 15, 900, AMBER);
  text(ctx, `1 ${state.decisionA}`, 1016, 268, 17, 900, '#ffffff');
  text(ctx, state.decisionACost, 1034, 288, 14.5, 700, '#ffd9a0');
  text(ctx, `2 ${state.decisionB}`, 1016, 312, 17, 900, '#ffffff');
}

export function decisionPanel(ctx, state) {
  // Drawn inside airframePanel; kept as the costs source.
  return decisionCosts(state.windKt);
}

export function speedPillar(ctx, state) {
  // Compact pillar: the big number is the thumbnail hierarchy the
  // blind duel rewarded, without the old full-height wall.
  panel(ctx, 280, 300, 76, 150, '#182838');
  text(ctx, 'SPEED', 318, 326, 13, 900, '#cfe3e8', 'center');
  ctx.fillStyle = '#2c4a58';
  ctx.fillRect(306, 336, 24, 62);
  ctx.fillStyle = AMBER;
  const fill = Math.min(62, (state.speedKt / 140) * 62);
  ctx.fillRect(306, 398 - fill, 24, fill);
  text(ctx, String(state.speedKt), 318, 440, 34, 900, '#ffffff', 'center');
}

export function altitudePillar(ctx, state) {
  panel(ctx, 916, 300, 76, 150, '#182838');
  text(ctx, 'ALT FT', 954, 326, 13, 900, '#cfe3e8', 'center');
  ctx.fillStyle = '#2c4a58';
  ctx.fillRect(942, 336, 24, 62);
  ctx.fillStyle = AMBER;
  const fill = Math.min(62, (state.altitudeFt / 420) * 62);
  ctx.fillRect(942, 398 - fill, 24, fill);
  text(ctx, String(state.altitudeFt), 954, 440, 34, 900, '#ffffff', 'center');
}

export function feedbackPill(ctx, state) {
  panel(ctx, 492, 198, 296, 44, '#182838');
  text(ctx, state.feedback, 640, 228, 22, 900, '#ffffff', 'center');
}

export function ringPill(ctx, state) {
  panel(ctx, 492, 136, 296, 54, '#182838');
  text(ctx, `RING ${state.ring}/${state.ringsTotal}`, 640, 160, 21, 900, '#ffffff', 'center');
  text(ctx, `GATE ${state.gateLow}–${state.gateHigh} KT · ${state.ringMetres} M`, 640, 181, 14.5, 800, AMBER, 'center');
}

export function crewRadio(ctx, state) {
  panel(ctx, 16, 548, 372, 68);
  ctx.fillStyle = AMBER;
  ctx.beginPath();
  ctx.arc(48, 582, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  text(ctx, 'S', 48, 590, 20, 900, INK, 'center');
  text(ctx, 'SARI · GROUND CREW', 80, 572, 14.5, 900, '#8a4b1d');
  text(ctx, state.radio, 80, 598, 16, 700, INK);
}

export function fanBanner(ctx, state) {
  // Amber banner under the decision panel, clear of the village:
  // the one shout the thumbnail needs.
  ctx.fillStyle = AMBER;
  ctx.beginPath();
  ctx.roundRect(1000, 356, 264, 46, 12);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  text(ctx, state.banner, 1132, 389, 28, 900, INK, 'center');
}

function gauge(ctx, x, label, value, frac, warn) {
  // Whole gauge plus its value label sits inside the 632..720 strip
  // with margin on every side: pill 638..658, dial 653..691, value 708.
  ctx.fillStyle = warn ? '#c93b2a' : AMBER;
  ctx.beginPath();
  ctx.roundRect(x - 52, 638, 104, 20, 8);
  ctx.fill();
  text(ctx, label, x, 653, 12, 900, warn ? '#ffffff' : INK, 'center');
  ctx.fillStyle = '#182838';
  ctx.beginPath();
  ctx.arc(x, 672, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8c97a';
  ctx.lineWidth = 3;
  ctx.stroke();
  const ang = Math.PI * 0.75 + Math.min(1, Math.max(0, frac)) * Math.PI * 1.5;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, 672);
  ctx.lineTo(x + Math.cos(ang) * 14, 672 + Math.sin(ang) * 14);
  ctx.stroke();
  text(ctx, value, x, 708, 10.5, 800, '#cfe3e8', 'center');
}

export function instrumentStrip(ctx, state) {
  ctx.fillStyle = '#182838';
  ctx.fillRect(0, 628, 1280, 92);
  panel(ctx, 14, 640, 150, 24, '#eaf6ff');
  text(ctx, 'INSTRUMENTS LIT', 89, 657, 13, 900, INK, 'center');
  text(ctx, 'SAWAH-07', 89, 690, 19, 900, '#ffffff', 'center');
  text(ctx, `RUN ${state.run}/12`, 89, 712, 13, 800, '#cfe3e8', 'center');
  const airborne = state.altitudeFt > 0 && state.speedKt > 0;
  // Only warnings with a cause in this frame light red: a parked
  // plane never shows STALL, spraying never shows GEAR DOWN, and
  // the engine is not permanently hot.
  gauge(ctx, 252, state.spraying ? 'SPRAY ON' : 'SPRAY OFF',
    state.spraying ? 'FAN FULL' : 'FAN READY', state.spraying ? 0.85 : 0.2, false);
  gauge(ctx, 382, state.hopperLitres < 60 ? 'HOPPER LOW' : 'HOPPER',
    `${state.hopperLitres} L`, state.hopperLitres / 230, state.hopperLitres < 60);
  gauge(ctx, 512, airborne && state.speedKt < 62 ? 'STALL' : 'SPEED OK',
    'GATE 80–95', state.speedKt / 140, airborne && state.speedKt < 62);
  gauge(ctx, 642, 'ATTITUDE', `${state.bankDeg}° BANK`,
    0.5 + state.bank / 2, false);
  gauge(ctx, 772, state.gearDown ? 'GEAR DOWN' : 'GEAR UP',
    state.gearDown ? '3 GREENS' : 'CLEAN', state.gearDown ? 0.9 : 0.15, false);
  gauge(ctx, 902, state.driftWarn && airborne ? 'DRIFT WARN' : 'DRIFT OK',
    `WIND ${state.windKt} KT`, state.windKt / 16, state.driftWarn && airborne);
  gauge(ctx, 1032, 'NOZZLE', `${state.nozzlePct}% BAR`,
    state.nozzlePct / 100, state.nozzlePct < 70);
  panel(ctx, 1120, 640, 146, 72, '#182838');
  text(ctx, 'THROTTLE', 1193, 660, 13, 900, '#cfe3e8', 'center');
  ctx.fillStyle = '#2c4a58';
  ctx.fillRect(1150, 670, 86, 10);
  ctx.fillStyle = '#c93b2a';
  ctx.fillRect(1150, 670, 86 * (state.throttle / 100), 10);
  text(ctx, `${state.throttle}%`, 1193, 704, 19, 900, '#ffffff', 'center');
}

export function chaseHud(ctx, state) {
  campaignBar(ctx, state);
  headingPill(ctx, state);
  goalPanel(ctx, state);
  windChart(ctx, state);
  airframePanel(ctx, state);
  decisionPanel(ctx, state);
  speedPillar(ctx, state);
  altitudePillar(ctx, state);
  ringPill(ctx, state);
  feedbackPill(ctx, state);
  crewRadio(ctx, state);
  fanBanner(ctx, state);
  instrumentStrip(ctx, state);
}
