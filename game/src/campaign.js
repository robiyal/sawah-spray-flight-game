// The Tegalrejo campaign: 12 spray runs over 9 named terraces,
// 3 forecast wind shifts, 6 refills in the bowser, 18 feats to earn
// before the harvest. Every number in the title lives here first.

export const TERRACES = [
  { name: 'Terrace 1 · Bawah', bund: 'South bund', blight: 34 },
  { name: 'Terrace 2 · Cermin', bund: 'Mirror bund', blight: 41 },
  { name: 'Terrace 3 · Tangga', bund: 'Stair bund', blight: 47 },
  { name: 'Terrace 4 · Palem', bund: 'Palm bund', blight: 52 },
  { name: 'Terrace 5 · Tengah', bund: 'Middle bund', blight: 58 },
  { name: 'Terrace 6 · Angin', bund: 'Wind bund', blight: 63 },
  { name: 'Terrace 7 · Desa', bund: 'Village bund', blight: 69 },
  { name: 'Terrace 8 · Tinggi', bund: 'High bund', blight: 74 },
  { name: 'Terrace 9 · Puncak', bund: 'East bund', blight: 81 },
];

export const SPRAY_RUNS = [
  { run: 1, terrace: 0, rings: 8, windFrom: 210, windKt: 5, shift: 0 },
  { run: 2, terrace: 1, rings: 8, windFrom: 225, windKt: 6, shift: 0 },
  { run: 3, terrace: 2, rings: 9, windFrom: 240, windKt: 7, shift: 1 },
  { run: 4, terrace: 3, rings: 9, windFrom: 235, windKt: 8, shift: 1 },
  { run: 5, terrace: 4, rings: 10, windFrom: 250, windKt: 8, shift: 1 },
  { run: 6, terrace: 5, rings: 10, windFrom: 240, windKt: 9, shift: 2 },
  { run: 7, terrace: 8, rings: 12, windFrom: 240, windKt: 9, shift: 2 },
  { run: 8, terrace: 6, rings: 11, windFrom: 255, windKt: 10, shift: 2 },
  { run: 9, terrace: 7, rings: 11, windFrom: 265, windKt: 10, shift: 3 },
  { run: 10, terrace: 8, rings: 12, windFrom: 270, windKt: 11, shift: 3 },
  { run: 11, terrace: 6, rings: 12, windFrom: 275, windKt: 12, shift: 3 },
  { run: 12, terrace: 8, rings: 12, windFrom: 280, windKt: 12, shift: 3 },
];

export const WIND_SHIFTS = [
  { atRun: 3, from: 240, to: 285, note: 'Wind veers west, east bund first' },
  { atRun: 6, from: 240, to: 300, note: 'Shift two pushes drift at the village' },
  { atRun: 9, from: 265, to: 320, note: 'Last shift, spray the high terraces early' },
];

export const FEATS = [
  'First fan', 'Clean village', 'Full fan x6', 'Ring streak 5',
  'Low pass 120 ft', 'Nozzle whisperer', 'Bund strip kiss',
  'Drift dodger', 'Terrace keeper', 'Hopper miser',
  'Shift reader', 'Go-around sage', 'Harvest hand',
  'Golden hour run', 'Nine terraces', 'Six refills spared',
  'Blight breaker', 'Harvest saved',
];

export const HOPPER_LITRES = 230;
export const REFILLS_IN_BOWSER = 6;
export const VILLAGE_DRIFT_PENALTY = 9000;

export function runCard(runNumber) {
  return SPRAY_RUNS[Math.min(11, Math.max(0, runNumber - 1))];
}

export function terraceOfRun(runNumber) {
  return TERRACES[runCard(runNumber).terrace];
}

export function forecastForRun(runNumber) {
  return WIND_SHIFTS.find((shift) => shift.atRun >= runNumber) ?? WIND_SHIFTS[2];
}
