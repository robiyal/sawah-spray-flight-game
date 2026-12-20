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
  panel(ctx, 504, 76, 272, 48, '#182838');
  text(ctx, 'HEADING', 560, 106, 14, 800, '#cfe3e8', 'center');
  text(ctx, `${state.heading}°`, 650, 110, 32, 900, '#ffffff', 'center');
  text(ctx, state.compass, 724, 106, 17, 900, AMBER, 'center');
}

export function goalPanel(ctx, state) {
  panel(ctx, 18, 140, 238, 200);
  text(ctx, `STAGE ${state.stage}/3`, 34, 168, 18, 900, '#c93b2a');
  text(ctx, `GOALS ${state.goalsDone}/6`, 240, 168, 16, 900, INK, 'right');
  state.goals.forEach((goal, i) => {
    const gy = 196 + i * 24;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(34, gy - 15, 17, 17);
    if (goal.done) {
      ctx.strokeStyle = '#2e8b3a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(36, gy - 7);
      ctx.lineTo(42, gy - 1);
      ctx.lineTo(52, gy - 16);
      ctx.stroke();
    }
    text(ctx, goal.label, 60, gy, 15.5, 700);
  });
}

export function windChart(ctx, state) {
  panel(ctx, 18, 354, 238, 84);
  text(ctx, 'CHART', 34, 380, 16, 900);
  text(ctx, `${state.chartNm} NM`, 240, 380, 15, 800, INK, 'right');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(68, 410, 22, 0, Math.PI * 2);
  ctx.stroke();
  const ang = (state.windFrom - 90) * Math.PI / 180;
  ctx.strokeStyle = '#c93b2a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(68 - Math.cos(ang) * 15, 410 - Math.sin(ang) * 15);
  ctx.lineTo(68 + Math.cos(ang) * 15, 410 + Math.sin(ang) * 15);
  ctx.stroke();
  text(ctx, `Wind ${state.windFrom}° ${state.windKt} kt`, 106, 406, 16, 800);
  text(ctx, state.driftNote, 106, 428, 15, 700, '#47616e');
}

export function airframePanel(ctx, state) {
  panel(ctx, 1024, 140, 238, 108);
  text(ctx, 'AIRFRAME', 1040, 168, 17, 900);
  text(ctx, `${state.airframe}%`, 1246, 168, 19, 900, '#2e8b3a', 'right');
  text(ctx, `NOZZLE BAR ${state.nozzlePct}%`, 1040, 194, 16, 900, '#c93b2a');
  text(ctx, `${state.jetsClogged} jets clogged, fan narrows`, 1040, 215, 13.5, 700);
  const hopperPct = Math.round((state.hopperLitres / 230) * 100);
  text(ctx, `HOPPER ${hopperPct}% · ${state.hopperLitres} L`, 1040, 237, 16, 900, '#c93b2a');
}

export function decisionPanel(ctx, state) {
  const costs = decisionCosts(state.windKt);
  panel(ctx, 1024, 260, 238, 118, '#ffe9b0');
  text(ctx, 'DECISION', 1040, 286, 15, 900, '#8a4b1d');
  text(ctx, state.decisionTitle, 1040, 311, 19, 900);
  text(ctx, `1 ${state.decisionA}`, 1040, 336, 16, 800);
  text(ctx, state.decisionACost, 1058, 355, 14, 700, '#6b4a1c');
  text(ctx, `2 ${state.decisionB}`, 1040, 375, 16, 800);
  return costs;
}

export function speedPillar(ctx, state) {
  panel(ctx, 288, 286, 92, 196, '#182838');
  text(ctx, 'SPEED KT', 334, 312, 13, 900, '#cfe3e8', 'center');
  ctx.fillStyle = '#2c4a58';
  ctx.fillRect(322, 326, 24, 104);
  ctx.fillStyle = AMBER;
  const fill = Math.min(104, (state.speedKt / 140) * 104);
  ctx.fillRect(322, 430 - fill, 24, fill);
  panel(ctx, 288, 436, 92, 46, '#182838');
  text(ctx, String(state.speedKt), 334, 470, 32, 900, '#ffffff', 'center');
}

export function altitudePillar(ctx, state) {
  panel(ctx, 900, 286, 92, 196, '#182838');
  text(ctx, 'ALT FT', 946, 312, 13, 900, '#cfe3e8', 'center');
  ctx.fillStyle = '#2c4a58';
  ctx.fillRect(934, 326, 24, 104);
  ctx.fillStyle = AMBER;
  const fill = Math.min(104, (state.altitudeFt / 420) * 104);
  ctx.fillRect(934, 430 - fill, 24, fill);
  panel(ctx, 900, 436, 92, 46, '#182838');
  text(ctx, String(state.altitudeFt), 946, 470, 32, 900, '#ffffff', 'center');
}

export function feedbackPill(ctx, state) {
  panel(ctx, 422, 224, 336, 50, '#182838');
  text(ctx, state.feedback, 590, 257, 23, 900, '#ffffff', 'center');
}

export function ringPill(ctx, state) {
  panel(ctx, 668, 140, 316, 60, '#182838');
  text(ctx, `RING ${state.ring}/${state.ringsTotal}`, 826, 166, 23, 900, '#ffffff', 'center');
  text(ctx, `GATE ${state.gateLow}–${state.gateHigh} KT · ${state.ringMetres} M`, 826, 188, 15, 800, AMBER, 'center');
}

export function crewRadio(ctx, state) {
  // Narrow two-line panel ending at x=348, clear of the tailplane tip
  // (x=362) and the rudder, so the whole tail stays visible.
  panel(ctx, 18, 534, 330, 84);
  ctx.fillStyle = AMBER;
  ctx.beginPath();
  ctx.arc(52, 576, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  text(ctx, 'S', 52, 584, 21, 900, INK, 'center');
  text(ctx, 'SARI · GROUND CREW', 86, 560, 15, 900, '#8a4b1d');
  const words = state.radio.split(' ');
  let line = '';
  let row = 0;
  for (const word of words) {
    if ((line + ' ' + word).trim().length > 27 && line) {
      text(ctx, line.trim(), 86, 584 + row * 22, 16, 700);
      line = word;
      row += 1;
    } else {
      line += ' ' + word;
    }
  }
  if (line.trim()) text(ctx, line.trim(), 86, 584 + row * 22, 16, 700);
}

export function fanBanner(ctx, state) {
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(1006, 390, 260, 52, 12);
  ctx.fill();
  text(ctx, state.banner, 1138, 426, 30, 900, AMBER, 'center');
  ctx.strokeStyle = 'rgba(23,48,60,0.65)';
  ctx.lineWidth = 1;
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
  text(ctx, `${state.speedKt} KT · ${state.altitudeFt} FT`, 89, 712, 13, 800, '#cfe3e8', 'center');
  gauge(ctx, 252, state.spraying ? 'SPRAY ON' : 'SPRAY OFF', `AIRSPEED ${state.speedKt}`, state.speedKt / 140, false);
  gauge(ctx, 382, state.hopperLitres < 60 ? 'HOPPER LOW' : 'HOPPER', `ATTITUDE ${state.bankDeg}°`, 0.5 + state.bank / 2, state.hopperLitres < 60);
  gauge(ctx, 512, 'STALL', `ALTIMETER ${state.altitudeFt}`, state.altitudeFt / 420, state.speedKt < 62);
  gauge(ctx, 642, 'HOT ENG', `TURN ${state.turnRate}`, 0.5 + state.turnRate / 60, false);
  gauge(ctx, 772, state.gearDown ? 'GEAR DOWN' : 'GEAR UP', `COMPASS ${state.heading}`, state.heading / 360, false);
  gauge(ctx, 902, 'DRIFT WARN', `VERT SPD ${state.verticalFpm}`, 0.5 + state.verticalFpm / 2400, state.driftWarn);
  gauge(ctx, 1032, 'NOZZLE', `HOPPER ${state.hopperLitres}L`, state.nozzlePct / 100, state.nozzlePct < 70);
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
