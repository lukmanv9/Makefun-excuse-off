// The One-Line Excuse-Off: an AI agent explains the outage.
// Writes the entry line to /output/entry.txt.
// Revised: line verified against the kit gate (UTF-8, 141 chars / 143 bytes, within the 1-180 cap).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "The 3 a.m. cron job ran twice because I told it once and it took that personally — production is down, but the retries are right on schedule.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
