// Flight and spray physics: seeded randomness, wind drift, terrace
// coverage, nozzle clogging, decision costs and run grading. Pure
// functions of state, so the staged screenshots and the live game
// agree number for number.

export function seededRng(seed) {
  let state = (seed * 2654435761) >>> 0;
  return function nextRandom() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return ((state >>> 0) % 100000) / 100000;
  };
}

export function driftVector(windFromDeg, windKt, altitudeFt) {
  const toward = ((windFromDeg + 180) % 360) * Math.PI / 180;
  const fallSeconds = Math.max(0.6, altitudeFt / 90);
  return {
    east: Math.sin(toward) * windKt * fallSeconds * 2.4,
    north: Math.cos(toward) * windKt * fallSeconds * 2.4,
    fallSeconds,
  };
}

export function sprayFanWidth(nozzlePct) {
  return 14 + 46 * (nozzlePct / 100);
}

export function coverageStep(coveragePct, spraying, altitudeFt, nozzlePct, dt) {
  if (!spraying) return coveragePct;
  const heightBand = altitudeFt < 90 ? 0.35 : altitudeFt > 260 ? 0.3 : 1;
  const gain = dt * 2.6 * heightBand * (nozzlePct / 100);
  return Math.min(100, coveragePct + gain);
}

export function hopperDrain(litres, spraying, dt) {
  return spraying ? Math.max(0, litres - dt * 7.5) : litres;
}

export function nozzleClogStep(nozzlePct, spraying, random, dt) {
  if (!spraying) return nozzlePct;
  const clogChance = dt * 0.012;
  return random() < clogChance ? Math.max(28, nozzlePct - 9) : nozzlePct;
}

export function villageDriftHit(drift, planeEast) {
  return drift.east > 26 && planeEast > 0.55;
}

export function decisionCosts(windKt) {
  return {
    sprayNowPenalty: 9000,
    climbCircleSeconds: 30 + Math.round(windKt * 0.9),
    goAroundLitres: 34,
    continueRiskPct: 18,
  };
}

export function ringVerdict(speedKt, altitudeFt, gateLow, gateHigh) {
  if (speedKt < gateLow) return 'TOO SLOW';
  if (speedKt > gateHigh) return 'TOO FAST';
  if (altitudeFt > 240) return 'TOO HIGH';
  return 'ON LINE';
}

export function landingVerdict(speedKt, altitudeFt, headingDeg, stripHeading) {
  const crab = Math.abs(((headingDeg - stripHeading + 540) % 360) - 180);
  if (speedKt > 78) return { word: 'FAST', grade: 'C' };
  if (crab > 24) return { word: 'CRABBED', grade: 'C' };
  if (altitudeFt > 60) return { word: 'FLOATING', grade: 'B' };
  return { word: 'KISS', grade: 'A' };
}

export function gradeRun(coveragePct, ringsHit, ringsTotal, villageHit, secondsLeft) {
  let points = coveragePct * 0.62 + (ringsHit / ringsTotal) * 30;
  points += Math.min(8, Math.max(0, secondsLeft) / 30);
  if (villageHit) points -= 26;
  if (points >= 92) return 'S';
  if (points >= 82) return 'A';
  if (points >= 70) return 'B';
  if (points >= 55) return 'C';
  return 'D';
}

export function harvestSavedPct(terraces) {
  const total = terraces.reduce((sum, t) => sum + t.coverage, 0);
  return Math.round(total / terraces.length);
}
