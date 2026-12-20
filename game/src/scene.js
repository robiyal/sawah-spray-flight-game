// The living valley: golden-hour sky, volcano, terraced sawah with
// water mirrors, the village the drift must miss, palms in the
// foreground, target rings, the spray fan, and the biplane seen from
// a rear three-quarter chase camera so the brief reads at a glance.
import { seededRng, sprayFanWidth } from './flight-model.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;

// Cover formation constants, locked by the one-variable repair plan
// (21 Dec 2026): the antagonist, the threatened village and the
// target ring must read in the scene itself, without panel text.
const COVER_FORMATION = {
  blightPatchW: 0.47, // of frame width, centred under the spray fan
  villageW: 0.18, // of frame width, in the drift path, lower right
  ringD: 0.108, // of frame width, centre on the nose line
  planeShadowOpacity: 0.35,
  mistConeAlphaTop: 0.26,
  mistConeAlphaGround: 0.04,
};

function skyGradient(ctx) {
  // True golden hour: deep indigo zenith cooling the top of frame,
  // a teal waist, then amber into a hot orange horizon. The warm/
  // cool split is what the champion's dusk wins on; a flat morning
  // wash reads a class below it.
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, '#26366b');
  g.addColorStop(0.22, '#3a5f8c');
  g.addColorStop(0.42, '#7a8fb0');
  g.addColorStop(0.58, '#d9b078');
  g.addColorStop(0.74, '#f29a5c');
  g.addColorStop(0.9, '#f7b267');
  g.addColorStop(1, '#f9c784');
  return g;
}

export function goldenSky(ctx, t) {
  ctx.fillStyle = skyGradient(ctx);
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const sunX = 1035;
  const sunY = 252;
  const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 320);
  glow.addColorStop(0, 'rgba(255,236,170,0.98)');
  glow.addColorStop(0.22, 'rgba(255,190,96,0.62)');
  glow.addColorStop(0.55, 'rgba(244,130,74,0.30)');
  glow.addColorStop(1, 'rgba(240,110,70,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 340, sunY - 340, 680, 680);
  ctx.fillStyle = '#ffedb8';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(sunX, sunY + 14, 48, 0, Math.PI);
  ctx.fill();
  // Strata clouds lit from below: violet tops, rose bellies, amber
  // rims near the sun. Real sunset bands, not white morning puffs.
  const rng = seededRng(41);
  const cloudTones = ['rgba(106,74,158,0.62)', 'rgba(196,84,138,0.6)',
    'rgba(240,150,96,0.6)', 'rgba(150,70,150,0.55)', 'rgba(255,190,120,0.65)',
    'rgba(84,90,170,0.58)', 'rgba(220,110,150,0.58)', 'rgba(64,140,180,0.55)',
    'rgba(240,110,80,0.6)', 'rgba(120,90,210,0.55)', 'rgba(255,160,170,0.6)',
    'rgba(70,180,160,0.5)'];
  for (let i = 0; i < 13; i += 1) {
    const cx = 70 + rng() * 1120 + Math.sin(t * 0.05 + i) * 6;
    const cy = 92 + rng() * 190;
    const cw = 90 + rng() * 130;
    ctx.fillStyle = cloudTones[i % cloudTones.length];
    ctx.beginPath();
    ctx.ellipse(cx, cy, cw, 10 + rng() * 7, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + cw * 0.45, cy + 6, cw * 0.55, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,214,150,0.75)';
    ctx.beginPath();
    ctx.ellipse(cx + cw * 0.2, cy + 9, cw * 0.7, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function volcanoAndHills(ctx) {
  // Plane 5, the farthest land: a pale violet range dissolving into
  // the sunset haze. Atmospheric perspective starts here — the
  // farther the plane, the paler and bluer it must read at 300px.
  ctx.fillStyle = 'rgba(138,148,190,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, 462);
  ctx.lineTo(120, 392);
  ctx.lineTo(250, 428);
  ctx.lineTo(560, 352);
  ctx.lineTo(720, 414);
  ctx.lineTo(900, 366);
  ctx.lineTo(1080, 420);
  ctx.lineTo(1280, 378);
  ctx.lineTo(1280, 462);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(190,170,200,0.4)';
  ctx.beginPath();
  ctx.moveTo(0, 462);
  ctx.lineTo(180, 416);
  ctx.lineTo(420, 446);
  ctx.lineTo(820, 402);
  ctx.lineTo(1060, 444);
  ctx.lineTo(1280, 420);
  ctx.lineTo(1280, 462);
  ctx.closePath();
  ctx.fill();
  // Volcano in haze: cool shadow face left, warm sunlit face right,
  // rose-lit summit. Paler than every plane in front of it.
  const cone = ctx.createLinearGradient(180, 168, 640, 440);
  cone.addColorStop(0, '#5a6a9c');
  cone.addColorStop(0.55, '#8a90ae');
  cone.addColorStop(1, '#b09a86');
  ctx.fillStyle = cone;
  ctx.beginPath();
  ctx.moveTo(180, 440);
  ctx.lineTo(408, 168);
  ctx.lineTo(472, 168);
  ctx.lineTo(640, 440);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(226,138,116,0.6)';
  ctx.beginPath();
  ctx.moveTo(440, 168);
  ctx.lineTo(472, 168);
  ctx.lineTo(640, 440);
  ctx.lineTo(520, 440);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(52,72,92,0.5)';
  ctx.lineWidth = 5;
  for (const ridge of [0.25, 0.45, 0.65]) {
    ctx.beginPath();
    ctx.moveTo(408 - ridge * 150, 168 + ridge * 210);
    ctx.quadraticCurveTo(440, 190 + ridge * 200, 472 + ridge * 130, 168 + ridge * 215);
    ctx.stroke();
  }
  ctx.fillStyle = '#f4c9a8';
  ctx.beginPath();
  ctx.moveTo(408, 168);
  ctx.lineTo(472, 168);
  ctx.lineTo(490, 202);
  ctx.lineTo(428, 202);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,236,210,0.9)';
  ctx.beginPath();
  ctx.moveTo(424, 168);
  ctx.lineTo(472, 168);
  ctx.lineTo(484, 190);
  ctx.lineTo(438, 190);
  ctx.closePath();
  ctx.fill();
  // Warm haze pooled at the volcano's foot, the champion's air
  // between planes: background melts, foreground stays crisp.
  const haze = ctx.createLinearGradient(0, 396, 0, 486);
  haze.addColorStop(0, 'rgba(249,199,132,0)');
  haze.addColorStop(0.55, 'rgba(249,199,132,0.38)');
  haze.addColorStop(1, 'rgba(249,199,132,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 396, VIEW_W, 90);
  // Plane 4: far hill band in pale blue-green haze, then a darker
  // near ridge, so each plane separates by value at thumbnail size.
  ctx.fillStyle = '#6d9683';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(320, 360, 640, 440);
  ctx.quadraticCurveTo(960, 350, 1280, 450);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(247,178,103,0.28)';
  ctx.beginPath();
  ctx.moveTo(0, 452);
  ctx.quadraticCurveTo(340, 372, 660, 438);
  ctx.quadraticCurveTo(980, 362, 1280, 436);
  ctx.lineTo(1280, 470);
  ctx.quadraticCurveTo(960, 392, 640, 464);
  ctx.quadraticCurveTo(320, 396, 0, 482);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#40684a';
  ctx.beginPath();
  ctx.moveTo(0, 512);
  ctx.quadraticCurveTo(360, 438, 720, 492);
  ctx.quadraticCurveTo(1020, 442, 1280, 498);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
}

const TERRACE_TONES = ['#69b84e', '#8fd35f', '#4f9e46', '#a8dd72', '#5cab52',
  '#7cc95e', '#c4d95e', '#3f8f4f', '#97c94e', '#d8c95a', '#57a86b', '#86b84a'];
const PLOT_TONES = ['#79c455', '#a5d95f', '#4c9a52', '#c9dc6a', '#5fb45e',
  '#8ac34e', '#e0d06a', '#3e8a5c', '#b5d97a', '#6db84e', '#d4b84e', '#4fae7a'];
const WATER_TONES = ['rgba(120,220,240,0.62)', 'rgba(244,183,140,0.62)',
  'rgba(240,130,180,0.6)', 'rgba(110,190,235,0.62)', 'rgba(252,205,140,0.66)',
  'rgba(150,140,235,0.58)', 'rgba(255,160,120,0.6)', 'rgba(90,220,200,0.58)'];

// Terrace bands in true perspective: thin and pale at the horizon,
// tall, dark and saturated at the viewer's feet. Band height, plot
// width, bund weight and haze all scale with depth, so the ground
// reads as five planes receding, not stripes stacked flat.
const BAND_DEPTH = [
  { y: 446, h: 16, tone: '#9db98a', plots: 11, haze: 0.46 },
  { y: 462, h: 19, tone: '#8fb573', plots: 10, haze: 0.38 },
  { y: 481, h: 23, tone: '#7fae62', plots: 9, haze: 0.3 },
  { y: 504, h: 28, tone: '#6da354', plots: 8, haze: 0.22 },
  { y: 532, h: 34, tone: '#5c984a', plots: 7, haze: 0.14 },
  { y: 566, h: 41, tone: '#4c8c42', plots: 6, haze: 0.07 },
  { y: 607, h: 49, tone: '#3d7f3a', plots: 6, haze: 0.03 },
  { y: 656, h: 62, tone: '#2f7034', plots: 5, haze: 0 },
];

export function terracedSawah(ctx, scroll, coverage) {
  for (let band = 0; band < BAND_DEPTH.length; band += 1) {
    const { y, h, tone, plots, haze } = BAND_DEPTH[band];
    const depth = band / (BAND_DEPTH.length - 1);
    const lift = Math.sin(scroll * 0.4 + band) * (2 + depth * 5);
    // Contour crest following the hill's curve, amplitude growing
    // toward the viewer: terraces wrap the land, they do not rule it.
    const crest = (x) => y + Math.sin((x / VIEW_W) * Math.PI * 1.7 + band * 0.9)
      * (5 + depth * 13) + lift;
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.moveTo(0, crest(0));
    for (let x = 160; x <= VIEW_W; x += 160) {
      ctx.quadraticCurveTo(x - 80, crest(x - 80) - 4, x, crest(x));
    }
    ctx.lineTo(VIEW_W, y + h + 16);
    ctx.lineTo(0, y + h + 16);
    ctx.closePath();
    ctx.fill();
    // Plots shrink toward the horizon: many small far, few wide near.
    const plotW = (VIEW_W + 120) / plots;
    for (let plot = 0; plot < plots; plot += 1) {
      const px = plot * plotW - 60 + (band % 3) * plotW * 0.3;
      ctx.fillStyle = PLOT_TONES[(band * 6 + plot) % PLOT_TONES.length];
      ctx.beginPath();
      ctx.moveTo(px, crest(px) + 2);
      ctx.quadraticCurveTo(px + plotW / 2, crest(px + plotW / 2) - 3,
        px + plotW, crest(px + plotW) + 2);
      ctx.lineTo(px + plotW, y + h + 8);
      ctx.lineTo(px, y + h + 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = `rgba(38,72,36,${0.3 + depth * 0.45})`;
      ctx.lineWidth = 1.4 + depth * 2.6;
      ctx.beginPath();
      ctx.moveTo(px + plotW, crest(px + plotW) + 2);
      ctx.lineTo(px + plotW - depth * 14, y + h + 8);
      ctx.stroke();
    }
    // Flooded plots mirror the sky: pale blue far, amber near,
    // pools widening as they approach the viewer.
    for (let pool = 0; pool < 3; pool += 1) {
      ctx.fillStyle = WATER_TONES[(band * 3 + pool) % WATER_TONES.length];
      ctx.beginPath();
      ctx.ellipse(190 + pool * 430 + band * 37, y + h * 0.62,
        (62 + depth * 92) - pool * 14, 3.5 + depth * 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,240,200,0.7)';
      ctx.beginPath();
      ctx.ellipse(160 + pool * 430 + band * 37, y + h * 0.56,
        26 + depth * 44, 1.8 + depth * 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // Atmospheric haze veil, thickest on the farthest band.
    if (haze > 0) {
      const veil = ctx.createLinearGradient(0, y - 10, 0, y + h + 12);
      veil.addColorStop(0, `rgba(168,184,205,${haze})`);
      veil.addColorStop(1, `rgba(168,184,205,${haze * 0.35})`);
      ctx.fillStyle = veil;
      ctx.fillRect(0, y - 10, VIEW_W, h + 22);
    }
    // Sunlit bund crest: thin and pale far, thick and warm near.
    ctx.strokeStyle = `rgba(255,240,190,${0.45 + depth * 0.45})`;
    ctx.lineWidth = 1.6 + depth * 2.8;
    ctx.beginPath();
    ctx.moveTo(0, crest(0));
    for (let x = 160; x <= VIEW_W; x += 160) {
      ctx.quadraticCurveTo(x - 80, crest(x - 80) - 4, x, crest(x));
    }
    ctx.stroke();
  }
  // Long evening shadows raking left across the terraces.
  ctx.fillStyle = 'rgba(42,48,96,0.34)';
  for (let shadow = 0; shadow < 7; shadow += 1) {
    const sx = 120 + shadow * 185;
    ctx.beginPath();
    ctx.moveTo(sx, 470);
    ctx.lineTo(sx + 34, 470);
    ctx.lineTo(sx - 150, 720);
    ctx.lineTo(sx - 210, 720);
    ctx.closePath();
    ctx.fill();
  }
  const cropRng = seededRng(555);
  for (let row = 0; row < 90; row += 1) {
    const rx = cropRng() * 1280;
    const ry = 470 + cropRng() * 240;
    ctx.strokeStyle = `rgba(${30 + cropRng() * 60},${110 + cropRng() * 80},40,0.5)`;
    // Crop rows lengthen toward the viewer, another depth cue.
    ctx.lineWidth = 1.2 + ((ry - 470) / 240) * 2.2;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + (14 + cropRng() * 24) * (0.5 + (ry - 470) / 160),
      ry - 3 + cropRng() * 6);
    ctx.stroke();
  }
  // Flower rows along the bunds: magenta, scarlet, violet and cyan
  // heads big enough to read as planted colour, not speckle.
  for (let dot = 0; dot < 280; dot += 1) {
    ctx.fillStyle = `hsl(${(dot * 47) % 360} 88% ${42 + (dot % 5) * 9}%)`;
    ctx.beginPath();
    ctx.arc(cropRng() * 1280, 545 + cropRng() * 165, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Bund lines converging on the horizon vanishing point: the
  // ground plane cue that turns stacked bands into receding land.
  ctx.strokeStyle = 'rgba(30,64,34,0.42)';
  for (let line = -6; line <= 6; line += 1) {
    ctx.lineWidth = 1.4 + Math.abs(line) * 0.32;
    ctx.beginPath();
    ctx.moveTo(650 + line * 26, 448);
    ctx.lineTo(650 + line * 196, 720);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,226,160,0.34)';
  ctx.lineWidth = 2;
  for (let line = -5; line <= 5; line += 1) {
    ctx.beginPath();
    ctx.moveTo(656 + line * 26, 448);
    ctx.lineTo(656 + line * 196, 720);
    ctx.stroke();
  }
  // Sunset glitter path on the flooded terraces under the sun:
  // short amber dashes widening and brightening toward the viewer.
  const glitter = seededRng(2027);
  for (let i = 0; i < 90; i += 1) {
    const gy = 458 + glitter() * 248;
    const depth = (gy - 458) / 248;
    const gx = 1010 + (glitter() - 0.5) * (90 + depth * 340);
    ctx.fillStyle = `rgba(255,${176 + Math.floor(glitter() * 52)},96,${0.24 + depth * 0.5})`;
    ctx.fillRect(gx, gy, 10 + depth * 44 * glitter(), 2 + depth * 3.4);
  }
  // Riser shadows: a dark lip under every terrace crest.
  for (const band of BAND_DEPTH) {
    ctx.fillStyle = 'rgba(22,48,30,0.30)';
    ctx.fillRect(0, band.y + band.h + 6, VIEW_W, 5);
  }
  // Planted colour variation across the plots: marigold, chili,
  // taro, young rice and fallow patches in distinct hues, so the
  // valley reads cultivated rather than one green wash.
  const patchTones = Array.from({ length: 24 }, (_, i) =>
    `hsla(${(i * 53) % 360}, 72%, ${34 + (i % 4) * 11}%, 0.30)`);
  const patchRng = seededRng(31337);
  for (let i = 0; i < 96; i += 1) {
    const px = patchRng() * 1240;
    const py = 462 + patchRng() * 238;
    const pw = 34 + patchRng() * 110;
    const ph = 7 + patchRng() * 16;
    ctx.fillStyle = patchTones[i % patchTones.length];
    ctx.beginPath();
    ctx.ellipse(px, py, pw, ph, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(0, 452, VIEW_W, Math.max(0, coverage - 40));
}

export function villageHouses(ctx) {
  // Plane 3, the midground village: back row small and hazed, front
  // row full size and warm, so the houses themselves recede.
  const rng = seededRng(97);
  for (let i = 0; i < 9; i += 1) {
    const row = Math.floor(i / 3);
    const s = [0.7, 0.88, 1.06][row];
    const hx = 982 + (i % 3) * 88 + rng() * 18;
    const hy = 522 + row * 40 + rng() * 6;
    ctx.save();
    ctx.translate(hx, hy);
    ctx.scale(s, s);
    ctx.fillStyle = ['#f3e2c2', '#f6d8c8', '#e8e4c8', '#f0d0b0', '#dce8d8'][i % 5];
    ctx.fillRect(0, 0, 46, 28);
    ctx.fillStyle = ['#b5502f', '#9c4a2d', '#c96a35', '#8a5a33',
      '#a83e3e', '#7a4a6e', '#c2784a', '#96502e', '#8c3a5c'][i % 9];
    ctx.beginPath();
    ctx.moveTo(-6, 2);
    ctx.lineTo(27, -20);
    ctx.lineTo(60, 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#5b3a24';
    ctx.fillRect(20, 14, 13, 20);
    ctx.fillStyle = ['#ffd873', '#ffb85c', '#fff0a8', '#ff9d5c'][i % 4];
    ctx.fillRect(6, 10, 9, 9);
    ctx.fillStyle = ['#fff0a8', '#ffd873', '#ff9d5c', '#ffb85c'][i % 4];
    ctx.fillRect(39, 10, 9, 9);
    ctx.restore();
    if (row === 0) {
      ctx.fillStyle = 'rgba(190,190,205,0.34)';
      ctx.fillRect(hx - 8, hy - 22, 70, 54);
    }
  }
}

export function foregroundPalms(ctx, scroll) {
  // Plane 1, nearest the camera: dark bund silhouettes cropped by
  // the frame corners and two huge edge palms, near-black against
  // the lit terraces. Cropped foreground is what makes the eye feel
  // the distance to everything behind it.
  ctx.fillStyle = '#1c3524';
  ctx.beginPath();
  ctx.moveTo(0, 720);
  ctx.lineTo(0, 636);
  ctx.quadraticCurveTo(150, 606, 330, 640);
  ctx.quadraticCurveTo(430, 656, 520, 720);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1280, 720);
  ctx.lineTo(1280, 628);
  ctx.quadraticCurveTo(1140, 602, 980, 638);
  ctx.quadraticCurveTo(880, 654, 800, 720);
  ctx.closePath();
  ctx.fill();
  const grassRng = seededRng(321);
  ctx.strokeStyle = '#12241a';
  ctx.lineCap = 'round';
  for (let tuft = 0; tuft < 46; tuft += 1) {
    const left = tuft < 23;
    const gx = left ? grassRng() * 330 : 950 + grassRng() * 330;
    const gy = 646 - Math.abs(gx - (left ? 150 : 1140)) * 0.06 + grassRng() * 8;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + 4, gy - 22, gx + 12 + grassRng() * 10, gy - 34);
    ctx.stroke();
  }
  const rng = seededRng(123);
  const palmSpots = [
    { x: -8, h: 292, w: 17, tone: '#14261b' },
    { x: 1288, h: 308, w: 18, tone: '#14261b' },
    { x: 206, h: 168, w: 9, tone: '#27402e' },
    { x: 1076, h: 176, w: 9, tone: '#27402e' },
  ];
  for (let i = 0; i < palmSpots.length; i += 1) {
    const spot = palmSpots[i];
    const px = spot.x + Math.sin(scroll + i * 2.1) * 5 + rng() * 10;
    const py = 720;
    const lean = (rng() - 0.5) * 30;
    const topX = px + lean * 1.7;
    const topY = py - spot.h;
    ctx.strokeStyle = spot.tone;
    ctx.lineWidth = spot.w;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + lean, py - spot.h * 0.55, topX, topY);
    ctx.stroke();
    ctx.lineWidth = spot.w * 0.55;
    for (let frond = 0; frond < 8; frond += 1) {
      const ang = Math.PI * (0.04 + frond * 0.13);
      const reach = spot.h * 0.52;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo(
        topX + Math.cos(ang) * reach * 0.62, topY - Math.sin(ang) * reach * 0.5,
        topX + Math.cos(ang) * reach, topY - Math.sin(ang) * reach * 0.34 + reach * 0.3,
      );
      ctx.stroke();
    }
  }
}

export function targetRingAhead(ctx, x, y, radius, pulse) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, 0.92);
  ctx.strokeStyle = 'rgba(255,170,40,0.30)';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(0, 0, radius + 5 + pulse * 3, 0, Math.PI * 2);
  ctx.stroke();
  // Dark separation edge so the ring stays readable where it crosses
  // the yellow wing; the orange band itself is the locked diameter.
  ctx.strokeStyle = 'rgba(96,42,8,0.65)';
  ctx.lineWidth = 19;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ff8a1e';
  ctx.lineWidth = 14;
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
  const boomY = 490;
  const driftPx = state.drift.east * 3.2;
  // No solid cone: a whisper of mist plus hundreds of droplet streaks
  // falling and leaning with the drift, dense at the centre of the fan
  // and thinning to nothing at its edges, so it reads as spray frozen
  // mid-fall rather than a spotlight triangle.
  // Locked mist cone: dense at the nozzle bar, thinning to a veil
  // where it lands on the blight, so the fan reads as one falling
  // cone of spray instead of separate white rays.
  const mist = ctx.createLinearGradient(0, boomY, 0, 622);
  mist.addColorStop(0, `rgba(242,252,228,${COVER_FORMATION.mistConeAlphaTop})`);
  mist.addColorStop(0.55, 'rgba(236,250,218,0.13)');
  mist.addColorStop(1, `rgba(226,248,210,${COVER_FORMATION.mistConeAlphaGround})`);
  ctx.fillStyle = mist;
  ctx.beginPath();
  ctx.moveTo(424, boomY);
  ctx.lineTo(776, boomY);
  ctx.lineTo(836 + fan + driftPx, 622);
  ctx.lineTo(364 - fan + driftPx, 622);
  ctx.closePath();
  ctx.fill();
  const rng = seededRng(700 + Math.floor(t * 8));
  ctx.lineCap = 'round';
  for (let i = 0; i < 130; i += 1) {
    const centred = (rng() + rng() + rng()) / 3;
    const fall = rng();
    const edge = Math.abs(centred - 0.5) * 2;
    const sx = 348 + centred * 504 + driftPx * fall + (centred - 0.5) * fan * fall;
    const sy = boomY + 4 + fall * 112;
    const len = 13 + rng() * 22 * (1 - edge * 0.45);
    const lean = 0.34 + driftPx / 220;
    ctx.strokeStyle = rng() < 0.3
      ? `rgba(214,246,196,${0.2 + (1 - edge) * 0.32})`
       : `rgba(255,255,255,${0.22 + (1 - edge) * 0.34})`;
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
  ctx.moveTo(760, 540);
  ctx.quadraticCurveTo(900, 522, 1006, 512);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(1028, 510);
  ctx.lineTo(998, 498);
  ctx.lineTo(1002, 524);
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
  ctx.translate(600, 398 + bob);
  ctx.rotate(bank);
  // Ground shadow on the terraces, thrown left of the sun side and
  // high enough to stay visible above the instrument strip: this is
  // what seats the plane in the valley instead of on it.
  ctx.fillStyle = `rgba(24,20,48,${COVER_FORMATION.planeShadowOpacity})`;
  ctx.beginPath();
  ctx.ellipse(-120, 172, 300, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(24,20,48,0.20)';
  ctx.beginPath();
  ctx.ellipse(-120, 172, 338, 32, 0, 0, Math.PI * 2);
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
  // Sunset rim: hot amber edge on the sun side of fuselage and wing,
  // cool shade on the away side. This is the light the demo lacked.
  ctx.strokeStyle = 'rgba(255,166,66,0.95)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(94, -90);
  ctx.quadraticCurveTo(122, -60, 100, -4);
  ctx.quadraticCurveTo(80, 68, 64, 116);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,196,96,0.9)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(60, -108);
  ctx.lineTo(358, -138);
  ctx.stroke();
  // Hot sunset rim along the sun-side wing edge and tailplane, thick
  // enough to survive thumbnail size.
  ctx.strokeStyle = 'rgba(255,150,52,0.95)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(120, -116);
  ctx.lineTo(360, -140);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(90, 128);
  ctx.lineTo(230, 108);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(84,110,140,0.55)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-64, 116);
  ctx.quadraticCurveTo(-76, 8, 2, -62);
  ctx.stroke();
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

// The antagonist made visible: one wide diseased terrace directly
// under the spray fan, dark brown-black against the green sawah,
// mottled with rot blotches and dead pale stalks. Chase frame only;
// the cockpit frame keeps the untouched terraces.
function blightPatch(ctx) {
  const w = VIEW_W * COVER_FORMATION.blightPatchW;
  const cx = 600;
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const top = 518;
  const bottom = 634;
  ctx.fillStyle = '#1e130c';
  ctx.beginPath();
  ctx.moveTo(x0 + 30, top);
  ctx.quadraticCurveTo(cx, top - 14, x1 - 30, top);
  ctx.lineTo(x1, bottom);
  ctx.lineTo(x0, bottom);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x0 + 30, top);
  ctx.quadraticCurveTo(cx, top - 14, x1 - 30, top);
  ctx.lineTo(x1, bottom);
  ctx.lineTo(x0, bottom);
  ctx.closePath();
  ctx.clip();
  // Sick terrace bands inside the patch, darkest at the front.
  const bands = ['#3a2410', '#2c1a0c', '#201206', '#160c04'];
  bands.forEach((tone, i) => {
    ctx.fillStyle = tone;
    ctx.fillRect(x0, top + i * 29, w, 29);
  });
  const rng = seededRng(909);
  for (let i = 0; i < 90; i += 1) {
    ctx.fillStyle = ['rgba(18,11,7,0.75)', 'rgba(92,62,34,0.65)',
      'rgba(122,102,44,0.55)', 'rgba(56,38,24,0.8)',
      'rgba(84,96,32,0.6)', 'rgba(140,72,30,0.55)',
      'rgba(74,44,84,0.5)', 'rgba(150,124,52,0.55)'][i % 8];
    ctx.beginPath();
    ctx.ellipse(x0 + rng() * w, top + rng() * (bottom - top),
      14 + rng() * 42, 4 + rng() * 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Dead stalks: pale strokes standing out of the rot.
  ctx.strokeStyle = 'rgba(232,205,140,0.95)';
  ctx.lineCap = 'round';
  for (let i = 0; i < 70; i += 1) {
    const sx = x0 + 12 + rng() * (w - 24);
    const sy = top + 16 + rng() * (bottom - top - 18);
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + (rng() - 0.5) * 18, sy - 18 - rng() * 20);
    ctx.stroke();
  }
  ctx.restore();
  const fringe = ['#c9a13a', '#a87a2a', '#d8c95a', '#8a6a34', '#b5502f'];
  for (let i = 0; i < 28; i += 1) {
    ctx.fillStyle = fringe[i % fringe.length];
    ctx.beginPath();
    ctx.arc(x0 + 18 + (w - 36) * (i / 27), top - 4 + Math.sin(i * 1.7) * 3,
      4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(24,16,10,0.9)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x0 + 30, top);
  ctx.quadraticCurveTo(cx, top - 14, x1 - 30, top);
  ctx.stroke();
}

// The threatened village at cover scale: a full cluster in the
// drift path at lower right, roofs and lit windows readable at
// thumbnail size, where the drift arrow lands. Chase frame only.
function villageInDriftPath(ctx) {
  const w = VIEW_W * COVER_FORMATION.villageW;
  const x0 = 1002;
  const houses = [
    { x: x0 + 26, y: 486, w: 54, wall: '#e8dcc0', roof: '#8a5a33' },
    { x: x0 + 118, y: 480, w: 58, wall: '#f0d8bc', roof: '#96502e' },
    { x: x0, y: 542, w: 66, wall: '#f6e3c2', roof: '#b5502f' },
    { x: x0 + 80, y: 536, w: 70, wall: '#f3e2c2', roof: '#a83e3e' },
    { x: x0 + 164, y: 544, w: 66, wall: '#e9e6c9', roof: '#c96a35' },
  ];
  // Packed-earth village ground the houses sit on, with a dirt
  // path running out toward the terraces: grounded, not floating.
  ctx.fillStyle = 'rgba(58,42,26,0.88)';
  ctx.beginPath();
  ctx.ellipse(x0 + w / 2, 614, w / 2 + 16, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(146,110,66,0.9)';
  ctx.beginPath();
  ctx.moveTo(x0 + 60, 632);
  ctx.lineTo(x0 + 104, 584);
  ctx.lineTo(x0 + 138, 584);
  ctx.lineTo(x0 + 150, 632);
  ctx.closePath();
  ctx.fill();
  // Banana and palm trees between the houses, sawah-village green.
  for (const [tx, ty, th] of [[x0 + 8, 548, 64], [x0 + 96, 540, 76],
    [x0 + 196, 546, 68], [x0 + 150, 500, 54]]) {
    ctx.strokeStyle = '#3a2c1c';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(tx, ty + th);
    ctx.quadraticCurveTo(tx + 4, ty + th * 0.5, tx + 9, ty);
    ctx.stroke();
    ctx.strokeStyle = '#2c6e3e';
    ctx.lineWidth = 4.5;
    for (let frond = 0; frond < 6; frond += 1) {
      const ang = Math.PI * (0.08 + frond * 0.17);
      ctx.beginPath();
      ctx.moveTo(tx + 9, ty);
      ctx.quadraticCurveTo(tx + 9 + Math.cos(ang) * 30, ty - Math.sin(ang) * 24,
        tx + 9 + Math.cos(ang) * 46, ty - Math.sin(ang) * 18 + 18);
      ctx.stroke();
    }
  }
  for (const house of houses) {
    const wallH = house.w * 0.62;
    ctx.fillStyle = house.wall;
    ctx.fillRect(house.x, house.y, house.w, wallH);
    ctx.fillStyle = 'rgba(120,78,44,0.35)';
    ctx.fillRect(house.x + house.w * 0.68, house.y, house.w * 0.32, wallH);
    ctx.strokeStyle = 'rgba(90,58,32,0.7)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(house.x, house.y, house.w, wallH);
    ctx.fillStyle = house.roof;
    ctx.beginPath();
    ctx.moveTo(house.x - 8, house.y + 2);
    ctx.lineTo(house.x + house.w / 2, house.y - house.w * 0.46);
    ctx.lineTo(house.x + house.w + 8, house.y + 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(70,36,20,0.65)';
    ctx.stroke();
    ctx.fillStyle = '#5b3a24';
    ctx.fillRect(house.x + house.w * 0.42, house.y + wallH * 0.42,
      house.w * 0.18, wallH * 0.58);
    ctx.fillStyle = '#ffd873';
    ctx.fillRect(house.x + house.w * 0.1, house.y + wallH * 0.24,
      house.w * 0.17, wallH * 0.3);
    ctx.fillRect(house.x + house.w * 0.72, house.y + wallH * 0.24,
      house.w * 0.17, wallH * 0.3);
  }
}

export function chaseScene(ctx, state, t) {
  goldenSky(ctx, t);
  volcanoAndHills(ctx);
  terracedSawah(ctx, state.scroll, state.coverage);
  blightPatch(ctx);
  sprayFanAndDrift(ctx, state, t);
  biplaneChaseRear(ctx, state, t);
  // Dashed flight path from the nose up to the ring, then a small
  // far ring beyond it: the target sits ahead in depth, not pasted
  // over the wing. The near ring clears the wingtip entirely.
  ctx.strokeStyle = 'rgba(255,233,176,0.75)';
  ctx.lineWidth = 3.5;
  ctx.setLineDash([10, 9]);
  ctx.beginPath();
  ctx.moveTo(712, 306);
  ctx.quadraticCurveTo(800, 262, 838, 238);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.save();
  ctx.globalAlpha = 0.5;
  targetRingAhead(ctx, 962, 172, 21, 0.5);
  ctx.restore();
  targetRingAhead(ctx, 884, 226, (VIEW_W * COVER_FORMATION.ringD) / 2,
    Math.sin(t * 3) * 0.5 + 0.5);
  foregroundPalms(ctx, state.scroll);
  villageInDriftPath(ctx);
}

// SAWAH-07 parked on the bund strip, side profile: two wings,
// struts, tail, gear, spray boom and the 07 rudder. Frames 3 and 4
// stage it at different scales so the aircraft is present in every
// frame of the dossier, not only the flying ones.
export function parkedBiplaneSide(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Ground shadow and strip surface.
  ctx.fillStyle = 'rgba(20,26,20,0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 66, 190, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  // Fuselage, nose right.
  const body = ctx.createLinearGradient(0, -46, 0, 30);
  body.addColorStop(0, '#ffe3a1');
  body.addColorStop(1, '#e8a83e');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(-168, -8);
  ctx.quadraticCurveTo(-60, -34, 70, -30);
  ctx.quadraticCurveTo(158, -26, 176, -4);
  ctx.quadraticCurveTo(158, 22, 60, 26);
  ctx.quadraticCurveTo(-80, 28, -168, 10);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(110,62,8,0.7)';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  // Sunset rim along the spine.
  ctx.strokeStyle = 'rgba(255,166,66,0.95)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-150, -14);
  ctx.quadraticCurveTo(-40, -36, 90, -30);
  ctx.stroke();
  // Upper and lower wings with struts.
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath();
  ctx.roundRect(-52, -86, 150, 22, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e8930c';
  ctx.beginPath();
  ctx.roundRect(-44, 16, 138, 19, 9);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#c93b2a';
  ctx.fillRect(76, -86, 22, 22);
  ctx.fillRect(72, 16, 22, 19);
  ctx.strokeStyle = '#6b4a1c';
  ctx.lineWidth = 5;
  for (const sx of [-34, 34, 78]) {
    ctx.beginPath();
    ctx.moveTo(sx, -64);
    ctx.lineTo(sx + 8, 16);
    ctx.stroke();
  }
  // Cockpit, pilot cap, hopper.
  ctx.fillStyle = '#274b5c';
  ctx.beginPath();
  ctx.ellipse(-6, -32, 34, 15, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2b183';
  ctx.beginPath();
  ctx.arc(-4, -40, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a4b1d';
  ctx.beginPath();
  ctx.arc(-4, -45, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a4a12';
  ctx.font = '900 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HOPPER', 74, 2);
  // Tail fin with 07 and tailplane.
  ctx.fillStyle = '#c93b2a';
  ctx.beginPath();
  ctx.moveTo(-176, 8);
  ctx.lineTo(-168, -58);
  ctx.lineTo(-122, -52);
  ctx.lineTo(-116, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff6dd';
  ctx.font = '900 24px system-ui, sans-serif';
  ctx.fillText('07', -146, -14);
  ctx.fillStyle = '#dd7a16';
  ctx.beginPath();
  ctx.roundRect(-196, 2, 86, 15, 7);
  ctx.fill();
  ctx.stroke();
  // Propeller at the nose.
  ctx.strokeStyle = 'rgba(60,45,30,0.85)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(184, -58);
  ctx.lineTo(184, 48);
  ctx.stroke();
  ctx.fillStyle = '#8a4b1d';
  ctx.beginPath();
  ctx.arc(182, -4, 11, 0, Math.PI * 2);
  ctx.fill();
  // Gear, wheels, spray boom with nozzles.
  ctx.strokeStyle = '#4a3520';
  ctx.lineWidth = 6;
  for (const gx of [-24, 66]) {
    ctx.beginPath();
    ctx.moveTo(gx, 24);
    ctx.lineTo(gx - 6, 54);
    ctx.stroke();
    ctx.fillStyle = '#22303a';
    ctx.beginPath();
    ctx.arc(gx - 6, 58, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9e6ea';
    ctx.beginPath();
    ctx.arc(gx - 6, 58, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#37505c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-58, 42);
  ctx.lineTo(104, 42);
  ctx.stroke();
  ctx.fillStyle = '#eaf6ff';
  for (let nozzle = 0; nozzle < 7; nozzle += 1) {
    const nx = -48 + nozzle * 24;
    ctx.beginPath();
    ctx.moveTo(nx - 5, 44);
    ctx.lineTo(nx + 5, 44);
    ctx.lineTo(nx, 55);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
