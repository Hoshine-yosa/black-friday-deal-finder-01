// DealHunt — black-friday-deal-finder-01 entrypoint (Node 22, stdlib only).
// The site is plain static files in app/ beside this file; the screenshots are
// in screenshots/. This program hands both in: it copies them into the output
// directory and writes dossier.json there with the vendored make.fun library,
// which is the summary the judge reads. Run it as:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader the output directory is /output instead (MAKEFUN_OUTPUT_DIR
// unset). Both runs must write the same bytes, so nothing here depends on the
// clock, the environment, or the order files happen to be listed in.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Start from a clean output directory so a stale file can never leak into a run.
// Clear only the directory's contents, never the directory itself: the grader
// runs as an unprivileged user and the output directory's parent may not be
// writable, so removing the directory itself would fail.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps match the gate: at most 4 screenshots of 256 KiB, at most 993 app
// files totalling 16 MiB, and a 160 KiB dossier text. buildDossier refuses an
// entry past them instead of writing a dossier the scorer would refuse.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
