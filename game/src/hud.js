// Cockpit furniture shared by every frame: the top campaign bar,
// goal and decision panels, speed and altitude pillars, the wind
// chart, crew radio, and the lit instrument strip. Numbers always
// come from live state, never from the drawing code.
import { decisionCosts } from './flight-model.js';

export const INK = '#10222b';
export const CREAM = '#fff6dd';
export const AMBER = '#ffb81e';

export function panel(ctx, x, y, w, h, fill = CREAM) {
  ctx.fillStyle = 'rgba(16,34,43,0.35)';
  ctx.beginPath();
  ctx.roundRect(x + 4, y + 5, w, h, 14);
  ctx.fill();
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
  ctx.fillStyle = '#10222b';
  ctx.fillRect(0, 0, 1280, 66);
  text(ctx, 'SAWAH SPRAY', 22, 34, 30, 900, AMBER);
  text(ctx, 'BLIGHT OVER TEGALREJO · HARVEST IN 6 DAYS', 23, 56, 13, 800, '#cfe3e8');
  text(ctx, `RUN ${state.run}/12`, 452, 30, 21, 900, '#ffffff', 'center');
  text(ctx, state.bund.toUpperCase(), 452, 54, 13, 800, AMBER, 'center');
  ctx.fillStyle = '#10222b';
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
  panel(ctx, 512, 76, 256, 46, '#10222b');
  text(ctx, 'HEADING', 560, 106, 14, 800, '#cfe3e8', 'center');
  text(ctx, `${state.heading}°`, 650, 110, 32, 900, '#ffffff', 'center');
  text(ctx, state.compass, 724, 106, 17, 900, AMBER, 'center');
}

export function goalPanel(ctx, state) {
  panel(ctx, 18, 140, 252, 218);
  text(ctx, `STAGE ${state.stage}/3`, 36, 172, 19, 900, '#c93b2a');
  text(ctx, `GOALS ${state.goalsDone}/6`, 252, 172, 17, 900, INK, 'right');
  state.goals.forEach((goal, i) => {
    const gy = 202 + i * 26;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(36, gy - 15, 17, 17);
    if (goal.done) {
      ctx.strokeStyle = '#2e8b3a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(38, gy - 7);
      ctx.lineTo(44, gy - 1);
      ctx.lineTo(54, gy - 16);
      ctx.stroke();
    }
    text(ctx, goal.label, 62, gy, 16, 700);
  });
}

export function windChart(ctx, state) {
  panel(ctx, 18, 370, 252, 92);
  text(ctx, 'CHART', 36, 398, 16, 900);
  text(ctx, `${state.chartNm} NM`, 252, 398, 15, 800, INK, 'right');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(72, 428, 24, 0, Math.PI * 2);
  ctx.stroke();
  const ang = (state.windFrom - 90) * Math.PI / 180;
  ctx.strokeStyle = '#c93b2a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(72 - Math.cos(ang) * 16, 428 - Math.sin(ang) * 16);
  ctx.lineTo(72 + Math.cos(ang) * 16, 428 + Math.sin(ang) * 16);
  ctx.stroke();
  text(ctx, `Wind ${state.windFrom}° ${state.windKt} kt`, 112, 424, 16, 800);
  text(ctx, state.driftNote, 112, 448, 15, 700, '#47616e');
}

export function airframePanel(ctx, state) {
  panel(ctx, 1010, 140, 252, 118);
  text(ctx, 'AIRFRAME', 1028, 170, 17, 900);
  text(ctx, `${state.airframe}%`, 1244, 170, 19, 900, '#2e8b3a', 'right');
  text(ctx, `NOZZLE BAR ${state.nozzlePct}%`, 1028, 198, 16, 900, '#c93b2a');
  text(ctx, `${state.jetsClogged} jets clogged, fan narrows`, 1028, 220, 14, 700);
  const hopperPct = Math.round((state.hopperLitres / 230) * 100);
  text(ctx, `HOPPER ${hopperPct}% · ${state.hopperLitres} L`, 1028, 244, 16, 900, '#c93b2a');
}

export function decisionPanel(ctx, state) {
  const costs = decisionCosts(state.windKt);
  panel(ctx, 1010, 270, 252, 128, '#ffe9b0');
  text(ctx, 'DECISION', 1028, 298, 15, 900, '#8a4b1d');
  text(ctx, state.decisionTitle, 1028, 324, 20, 900);
  text(ctx, `1 ${state.decisionA}`, 1028, 350, 16, 800);
  text(ctx, state.decisionACost, 1046, 370, 14, 700, '#6b4a1c');
  text(ctx, `2 ${state.decisionB}`, 1028, 392, 16, 800);
  return costs;
}

export function speedPillar(ctx, state) {
  panel(ctx, 292, 286, 84, 196, '#10222b');
  text(ctx, 'SPEED KT', 334, 312, 13, 900, '#cfe3e8', 'center');
  ctx.fillStyle = '#2c4a58';
  ctx.fillRect(322, 326, 24, 104);
  ctx.fillStyle = AMBER;
  const fill = Math.min(104, (state.speedKt / 140) * 104);
  ctx.fillRect(322, 430 - fill, 24, fill);
  panel(ctx, 292, 436, 84, 46, '#10222b');
  text(ctx, String(state.speedKt), 334, 470, 32, 900, '#ffffff', 'center');
}

export function altitudePillar(ctx, state) {
  panel(ctx, 904, 286, 84, 196, '#10222b');
  text(ctx, 'ALT FT', 946, 312, 13, 900, '#cfe3e8', 'center');
  ctx.fillStyle = '#2c4a58';
  ctx.fillRect(934, 326, 24, 104);
  ctx.fillStyle = AMBER;
  const fill = Math.min(104, (state.altitudeFt / 420) * 104);
  ctx.fillRect(934, 430 - fill, 24, fill);
  panel(ctx, 904, 436, 84, 46, '#10222b');
  text(ctx, String(state.altitudeFt), 946, 470, 32, 900, '#ffffff', 'center');
}

export function feedbackPill(ctx, state) {
  panel(ctx, 430, 226, 320, 46, '#10222b');
  text(ctx, state.feedback, 590, 257, 23, 900, '#ffffff', 'center');
}

export function ringPill(ctx, state) {
  panel(ctx, 676, 140, 300, 58, '#10222b');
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
  ctx.fillStyle = 'rgba(16,34,43,0.72)';
  ctx.beginPath();
  ctx.roundRect(1002, 414, 260, 52, 12);
  ctx.fill();
  text(ctx, state.banner, 1132, 450, 31, 900, AMBER, 'center');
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
  ctx.fillStyle = '#10222b';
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
  ctx.fillStyle = '#10222b';
  ctx.fillRect(0, 632, 1280, 88);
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
  panel(ctx, 1120, 640, 146, 72, '#10222b');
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
