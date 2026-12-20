// The living valley: golden-hour sky, volcano, terraced sawah with
// water mirrors, the village the drift must miss, palms in the
// foreground, target rings, the spray fan, and the biplane seen from
// a rear three-quarter chase camera so the brief reads at a glance.
import { seededRng, sprayFanWidth } from './flight-model.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;

function skyGradient(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, '#5faebd');
  g.addColorStop(0.3, '#5faebd');
  g.addColorStop(0.55, '#a8d3c8');
  g.addColorStop(0.68, '#f6cf8b');
  g.addColorStop(1, '#f9a95c');
  return g;
}

export function goldenSky(ctx, t) {
  ctx.fillStyle = skyGradient(ctx);
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const sunX = 1035;
  const sunY = 196;
  const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 240);
  glow.addColorStop(0, 'rgba(255,244,190,0.95)');
  glow.addColorStop(0.25, 'rgba(255,205,110,0.55)');
  glow.addColorStop(1, 'rgba(255,180,90,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 260, sunY - 260, 520, 520);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  const rng = seededRng(41);
  for (let i = 0; i < 7; i += 1) {
    const cx = 90 + rng() * 1080 + Math.sin(t * 0.05 + i) * 6;
    const cy = 92 + rng() * 120;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 58 + rng() * 46, 13 + rng() * 7, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 42, cy + 5, 40, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function volcanoAndHills(ctx) {
  ctx.fillStyle = '#5d7d8c';
  ctx.beginPath();
  ctx.moveTo(180, 440);
  ctx.lineTo(408, 168);
  ctx.lineTo(472, 168);
  ctx.lineTo(640, 440);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7d9aa8';
  ctx.beginPath();
  ctx.moveTo(408, 168);
  ctx.lineTo(472, 168);
  ctx.lineTo(522, 262);
  ctx.lineTo(434, 262);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,240,210,0.85)';
  ctx.beginPath();
  ctx.moveTo(408, 168);
  ctx.lineTo(472, 168);
  ctx.lineTo(490, 202);
  ctx.lineTo(428, 202);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4e7d5a';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(320, 360, 640, 440);
  ctx.quadraticCurveTo(960, 350, 1280, 450);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
}

const TERRACE_TONES = ['#69b84e', '#8fd35f', '#4f9e46', '#a8dd72', '#5cab52', '#7cc95e'];

export function terracedSawah(ctx, scroll, coverage) {
  for (let band = 0; band < 7; band += 1) {
    const y = 452 + band * 40;
    const lift = Math.sin(scroll * 0.4 + band) * 4;
    ctx.fillStyle = TERRACE_TONES[band % TERRACE_TONES.length];
    ctx.beginPath();
    ctx.moveTo(0, y + 44);
    ctx.quadraticCurveTo(340, y - 26 + lift, 680, y + 6);
    ctx.quadraticCurveTo(1010, y - 22 - lift, 1280, y + 14);
    ctx.lineTo(1280, y + 48);
    ctx.quadraticCurveTo(900, y + 22, 520, y + 44);
    ctx.quadraticCurveTo(240, y + 58, 0, y + 48);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,246,200,0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, y + 44);
    ctx.quadraticCurveTo(340, y - 26 + lift, 680, y + 6);
    ctx.quadraticCurveTo(1010, y - 22 - lift, 1280, y + 14);
    ctx.stroke();
    if (band % 2 === 0) {
      ctx.fillStyle = 'rgba(190,232,240,0.55)';
      ctx.beginPath();
      ctx.ellipse(240 + band * 150, y + 26, 150, 9, 0, 0, Math.PI * 2);
      ctx.ellipse(880 - band * 60, y + 30, 120, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const cropRng = seededRng(555);
  for (let row = 0; row < 90; row += 1) {
    const rx = cropRng() * 1280;
    const ry = 470 + cropRng() * 240;
    ctx.strokeStyle = `rgba(${30 + cropRng() * 60},${110 + cropRng() * 80},40,0.5)`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + 26 + cropRng() * 40, ry - 3 + cropRng() * 6);
    ctx.stroke();
  }
  for (let dot = 0; dot < 130; dot += 1) {
    ctx.fillStyle = ['#ffe873', '#ffb3c8', '#ffffff', '#ffd1a3', '#c8a2ff', '#8ae0d4', '#ff9d76', '#e8f7a0'][dot % 8];
    ctx.beginPath();
    ctx.arc(cropRng() * 1280, 560 + cropRng() * 150, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(0, 452, VIEW_W, Math.max(0, coverage - 40));
}

export function villageHouses(ctx) {
  const rng = seededRng(97);
  for (let i = 0; i < 9; i += 1) {
    const hx = 982 + (i % 3) * 88 + rng() * 18;
    const hy = 516 + Math.floor(i / 3) * 38 + rng() * 6;
    ctx.fillStyle = '#f3e2c2';
    ctx.fillRect(hx, hy, 46, 28);
    ctx.fillStyle = ['#b5502f', '#9c4a2d', '#c96a35', '#8a5a33'][i % 4];
    ctx.beginPath();
    ctx.moveTo(hx - 6, hy + 2);
    ctx.lineTo(hx + 27, hy - 20);
    ctx.lineTo(hx + 60, hy + 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#5b3a24';
    ctx.fillRect(hx + 20, hy + 14, 13, 20);
    ctx.fillStyle = '#ffd873';
    ctx.fillRect(hx + 6, hy + 10, 9, 9);
    ctx.fillRect(hx + 39, hy + 10, 9, 9);
  }
}

export function foregroundPalms(ctx, scroll) {
  const rng = seededRng(123);
  const palmSpots = [36, 196, 1086, 1244];
  for (let i = 0; i < palmSpots.length; i += 1) {
    const px = palmSpots[i] + Math.sin(scroll + i * 2.1) * 6 + rng() * 14;
    const py = 716;
    const lean = (rng() - 0.5) * 26;
    ctx.strokeStyle = '#3d5a34';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + lean, py - 96, px + lean * 1.7, py - 168);
    ctx.stroke();
    ctx.lineWidth = 5;
    for (let frond = 0; frond < 7; frond += 1) {
      const ang = Math.PI * (0.08 + frond * 0.14);
      const fx = px + lean * 1.7;
      const fy = py - 168;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.quadraticCurveTo(
        fx + Math.cos(ang) * 58, fy - Math.sin(ang) * 44,
        fx + Math.cos(ang) * 92, fy - Math.sin(ang) * 30 + 26,
      );
      ctx.stroke();
    }
  }
}

export function targetRingAhead(ctx, x, y, radius, pulse) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, 0.92);
  ctx.strokeStyle = 'rgba(255,170,40,0.35)';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.arc(0, 0, radius + 8 + pulse * 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ff8a1e';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ffe9b0';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function sprayFanAndDrift(ctx, state, t) {
  if (!state.spraying) return;
  const fan = sprayFanWidth(state.nozzlePct);
  const boomY = 524;
  const driftPx = state.drift.east * 3.2;
  // No solid cone: a whisper of mist plus hundreds of droplet streaks
  // falling and leaning with the drift, dense at the centre of the fan
  // and thinning to nothing at its edges, so it reads as spray frozen
  // mid-fall rather than a spotlight triangle.
  const mist = ctx.createLinearGradient(0, boomY, 0, 632);
  mist.addColorStop(0, 'rgba(240,252,226,0.20)');
  mist.addColorStop(1, 'rgba(226,248,210,0.05)');
  ctx.fillStyle = mist;
  ctx.beginPath();
  ctx.moveTo(372, boomY);
  ctx.lineTo(828, boomY);
  ctx.lineTo(884 + fan + driftPx, 632);
  ctx.lineTo(316 - fan + driftPx, 632);
  ctx.closePath();
  ctx.fill();
  const rng = seededRng(700 + Math.floor(t * 8));
  ctx.lineCap = 'round';
  for (let i = 0; i < 460; i += 1) {
    const centred = (rng() + rng() + rng()) / 3;
    const fall = rng();
    const edge = Math.abs(centred - 0.5) * 2;
    const sx = 348 + centred * 504 + driftPx * fall + (centred - 0.5) * fan * fall;
    const sy = boomY + 4 + fall * 96;
    const len = 13 + rng() * 22 * (1 - edge * 0.45);
    const lean = 0.34 + driftPx / 220;
    ctx.strokeStyle = rng() < 0.3
      ? `rgba(214,246,196,${0.34 + (1 - edge) * 0.5})`
      : `rgba(255,255,255,${0.36 + (1 - edge) * 0.54})`;
    ctx.lineWidth = 2.2 + (1 - edge) * 1.9;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + len * lean, sy + len);
    ctx.stroke();
    ctx.fillStyle = `rgba(255,255,255,${0.3 + (1 - edge) * 0.55})`;
    ctx.beginPath();
    ctx.arc(sx + len * lean, sy + len + 2, 1.6 + (1 - edge) * 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  // Short jets straight off each nozzle, fanning outward.
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 3;
  for (let nozzle = 0; nozzle < 13; nozzle += 1) {
    const nx = 360 + nozzle * 40;
    const spread = (nozzle - 6) * 2.6;
    ctx.beginPath();
    ctx.moveTo(nx, boomY + 10);
    ctx.lineTo(nx + spread + 9, boomY + 40);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 9]);
  ctx.beginPath();
  ctx.moveTo(760, 560);
  ctx.quadraticCurveTo(900, 540, 1010, 528);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(1032, 526);
  ctx.lineTo(1002, 514);
  ctx.lineTo(1006, 540);
  ctx.closePath();
  ctx.fill();
}

// A tapered wing with dihedral: full chord at the root, narrow raised
// tips, a shaded underside band. A straight bar reads as a plank; this
// reads as a wing seen from behind and above.
function wingBar(ctx, x, y, w, h, tone, tip, shade) {
  const cx = x + w / 2;
  const rise = h * 0.42;
  const tipChord = h * 0.52;
  const outline = () => {
    ctx.beginPath();
    ctx.moveTo(x + 14, y - rise);
    ctx.lineTo(cx, y);
    ctx.lineTo(x + w - 14, y - rise);
    ctx.quadraticCurveTo(x + w + 4, y - rise + tipChord * 0.5, x + w - 16, y - rise + tipChord);
    ctx.lineTo(cx, y + h);
    ctx.lineTo(x + 16, y - rise + tipChord);
    ctx.quadraticCurveTo(x - 4, y - rise + tipChord * 0.5, x + 14, y - rise);
    ctx.closePath();
  };
  outline();
  ctx.fillStyle = tone;
  ctx.fill();
  ctx.save();
  outline();
  ctx.clip();
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + h * 0.58);
  ctx.lineTo(cx, y + h * 0.72);
  ctx.lineTo(x + w + 6, y + h * 0.58);
  ctx.lineTo(x + w + 6, y + h + 8);
  ctx.lineTo(x - 6, y + h + 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = tip;
  ctx.fillRect(x - 6, y - rise - 6, 58, h + rise + 14);
  ctx.fillRect(x + w - 52, y - rise - 6, 58, h + rise + 14);
  ctx.strokeStyle = 'rgba(120,70,10,0.4)';
  ctx.lineWidth = 3;
  for (let rib = 1; rib < 10; rib += 1) {
    const rx = x + (w / 10) * rib;
    const lift = Math.abs(rx - cx) / (w / 2);
    ctx.beginPath();
    ctx.moveTo(rx, y - rise * lift + 3);
    ctx.lineTo(rx - 7, y + h - rise * lift * 0.6 - 3);
    ctx.stroke();
  }
  ctx.restore();
  outline();
  ctx.strokeStyle = 'rgba(110,62,8,0.65)';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,248,214,0.9)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 20, y - rise + 2);
  ctx.lineTo(cx, y + 2);
  ctx.lineTo(x + w - 20, y - rise + 2);
  ctx.stroke();
}

export function biplaneChaseRear(ctx, state, t) {
  const bob = Math.sin(t * 2.2) * 5;
  const bank = state.bank * 0.06;
  ctx.save();
  ctx.translate(600, 432 + bob);
  ctx.rotate(bank);
  ctx.fillStyle = 'rgba(40,70,40,0.35)';
  ctx.beginPath();
  ctx.ellipse(30, 196, 300, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  // Lower wing first, deepest orange, so the fuselage draws over it.
  wingBar(ctx, -292, 40, 584, 40, '#e8930c', '#c93b2a', '#b96a08');
  // Fuselage tapering away to the nose, offset for three-quarter.
  // Pale cream against both wings so the body never disappears.
  const body = ctx.createLinearGradient(-76, 0, 118, 0);
  body.addColorStop(0, '#e8a83e');
  body.addColorStop(0.5, '#ffe3a1');
  body.addColorStop(1, '#fff3cf');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(-64, 116);
  ctx.quadraticCurveTo(-76, 8, 2, -62);
  ctx.quadraticCurveTo(44, -96, 94, -90);
  ctx.quadraticCurveTo(122, -60, 100, -4);
  ctx.quadraticCurveTo(80, 68, 64, 116);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(110,62,8,0.7)';
  ctx.lineWidth = 4;
  ctx.stroke();
  // Upper wing over the fuselage root, brightest value, dominant span.
  wingBar(ctx, -372, -112, 744, 48, '#ffd23e', '#c93b2a', '#e8a812');
  // Hopper tank and cockpit with the pilot.
  ctx.fillStyle = '#f7e7bd';
  ctx.beginPath();
  ctx.roundRect(-6, -66, 92, 44, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#7a4a12';
  ctx.font = '900 19px system-ui, sans-serif';
  ctx.fillText('HOPPER', 40, -38);
  ctx.fillStyle = '#274b5c';
  ctx.beginPath();
  ctx.ellipse(28, 6, 44, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2b183';
  ctx.beginPath();
  ctx.arc(30, -6, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a4b1d';
  ctx.beginPath();
  ctx.arc(30, -13, 17, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(12, -16, 36, 7);
  ctx.fillStyle = '#10222b';
  ctx.fillRect(18, -10, 25, 7);
  // Tailplane first, then the rudder in front of it, nearest the chase
  // camera: this is what makes the angle read as chase, not front.
  wingBar(ctx, -238, 122, 476, 38, '#dd7a16', '#c93b2a', '#a8540c');
  ctx.fillStyle = '#c93b2a';
  ctx.beginPath();
  ctx.moveTo(-16, 138);
  ctx.lineTo(2, 52);
  ctx.lineTo(66, 58);
  ctx.lineTo(58, 138);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,30,20,0.6)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#fff6dd';
  ctx.font = '900 27px system-ui, sans-serif';
  ctx.textAlign = 'center';
  // High on the rudder, clear of the spray boom crossing below it.
  ctx.fillText('07', 26, 90);
  ctx.strokeStyle = '#6b4a1c';
  ctx.lineWidth = 7;
  for (const sx of [-268, -150, 196, 292]) {
    ctx.beginPath();
    ctx.moveTo(sx, -62);
    ctx.lineTo(sx + (sx < 0 ? 26 : -26), 46);
    ctx.stroke();
  }
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(70,50,25,0.75)';
  for (const sx of [-268, 292]) {
    ctx.beginPath();
    ctx.moveTo(sx, -60);
    ctx.lineTo(sx + (sx < 0 ? 118 : -118), 46);
    ctx.stroke();
  }
  // Propeller blur at the far nose.
  ctx.save();
  ctx.translate(96, -84);
  ctx.rotate(t * 9);
  ctx.fillStyle = 'rgba(60,45,30,0.5)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 86, 0, 0, Math.PI * 2);
  ctx.ellipse(0, 0, 86, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#8a4b1d';
  ctx.beginPath();
  ctx.arc(96, -84, 15, 0, Math.PI * 2);
  ctx.fill();
  // Landing gear and the spray boom with its nozzles.
  ctx.strokeStyle = '#4a3520';
  ctx.lineWidth = 8;
  for (const gx of [-96, 118]) {
    ctx.beginPath();
    ctx.moveTo(gx, 78);
    ctx.lineTo(gx - 14, 132);
    ctx.stroke();
    ctx.fillStyle = '#22303a';
    ctx.beginPath();
    ctx.arc(gx - 16, 140, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9e6ea';
    ctx.beginPath();
    ctx.arc(gx - 16, 140, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#37505c';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-252, 92);
  ctx.lineTo(252, 92);
  ctx.stroke();
  ctx.fillStyle = '#eaf6ff';
  for (let nozzle = 0; nozzle < 13; nozzle += 1) {
    const nx = -240 + nozzle * 40;
    ctx.beginPath();
    ctx.moveTo(nx - 6, 94);
    ctx.lineTo(nx + 6, 94);
    ctx.lineTo(nx, 108);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function chaseScene(ctx, state, t) {
  goldenSky(ctx, t);
  volcanoAndHills(ctx);
  terracedSawah(ctx, state.scroll, state.coverage);
  villageHouses(ctx);
  targetRingAhead(ctx, 852, 252, 62, Math.sin(t * 3) * 0.5 + 0.5);
  sprayFanAndDrift(ctx, state, t);
  biplaneChaseRear(ctx, state, t);
  foregroundPalms(ctx, state.scroll);
}
