# SAWAH SPRAY — 12 spray runs, 9 terraces, 3 wind shifts, 6 refills, 18 feats

[![make.fun bounty](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/robiyal/sawah-spray-flight-game/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/robiyal/sawah-spray-flight-game/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

A yellow crop-duster biplane over the terraced rice fields of
Tegalrejo, six days before harvest. Blight is spreading terrace by
terrace and the wind keeps turning toward the village. Fly 12 spray
runs across 9 named terraces, thread the target rings low and slow,
and decide on every pass: spray now and let the drift fall where the
wind takes it, or climb, circle, and pay the seconds.

- **12 spray runs, 9 terraces** — each run has its own terrace,
  ring line, wind and grade; coverage is measured per terrace.
- **3 wind shifts** — forecast on the chart before they arrive;
  drift is simulated, and spray that drifts onto the village costs
  9,000 and the run's clean grade.
- **6 refills** — the hopper holds 230 litres, nozzles clog jet by
  jet and narrow the fan; every turnaround is a pick-1-of-3:
  refill, repair the nozzle bar, or refit, each priced in minutes
  before the next shift.
- **18 feats** — clean village, full fan, ring streaks, bund-strip
  landings and more, audited on the flight recorder after the
  harvest is saved.

## Play

Open `game/index.html` in a desktop browser. No network, no build.

- Arrow keys / A D: bank and turn. Arrow up/down: climb and dive.
- W / S: throttle. Space or mouse hold: spray. Mouse move: steer.
- 1 / 2: take the decision on the panel. L: final approach to the
  bund strip. 1 / 2 / 3 on the ground: refill, repair, refit.
- Enter: next run. R: recorder. M: mute.

## Hand-in

`node main.ts` copies `game/` and `screenshots/` to the output
directory and writes `dossier.json` with the kit library in
`vendor/makefun-game.ts`.
