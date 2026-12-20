// SAWAH SPRAY hand-in program: copies the playable game and its four
// screenshots into the output directory, then writes the dossier the
// judge reads. The output directory itself is never removed; it may be
// a bind mount in the grader, so only its contents are replaced.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'out');

function handInSawahSpray(): void {
  mkdirSync(out, { recursive: true });
  for (const part of ['game', 'screenshots']) {
    rmSync(join(out, part), { recursive: true, force: true });
    cpSync(join(here, part), join(out, part), { recursive: true });
  }
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(out, 'dossier.json'), dossier);
  const title = 'SAWAH SPRAY — 12 spray runs, 9 terraces, 3 wind shifts, 6 refills, 18 feats';
  console.log(`${title}: game, 4 screenshots, dossier.json handed in`);
}

handInSawahSpray();
