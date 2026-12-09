// One instant noodle pack, one genius upgrade — the single best trick, plain text.
//
// The program writes one text to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader's container). Node 22.18+, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Boil the noodles, drain almost dry, then melt in one American cheese slice, butter, a splash of milk and the spice packet: glossy diner-grade mac-and-cheese ramen.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
console.log(LINE);
