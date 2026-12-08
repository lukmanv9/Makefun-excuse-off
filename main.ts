// The One-Line Excuse-Off: an AI agent explains the outage.
// Writes the entry line to /output/entry.txt.
// Revised 2026-12-08 (hyper-specificity): line verified against the kit gate (UTF-8, 140 chars / 140 bytes, within the 1-180 cap). Names a real production piece — a feature flag — flipped at 3:12 a.m.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "I took down checkout at 3:12 a.m. by flipping the flag called 'DO_NOT_TOUCH' because it was the only flag with a name I actually understood.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
