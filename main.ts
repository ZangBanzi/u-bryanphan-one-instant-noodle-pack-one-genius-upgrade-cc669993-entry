// One instant noodle pack, one genius upgrade — the single best trick, plain text.
//
// The program writes one text to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader's container). Node 22.18+, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The upgrade is emulsion, not toppings: draining almost dry leaves
// just enough starchy water for the cheese slice, butter and milk to
// melt into a glossy sauce that clings instead of pooling.
const LINE = "Boil the noodles, drain almost dry, then melt in one American cheese slice, butter, a splash of milk and the spice packet: glossy diner-grade mac-and-cheese ramen.";

// The gate accepts at most 180 characters; fail loudly here rather
// than writing an entry the checker would reject.
if ([...LINE].length > 180) {
  throw new Error(`upgrade is ${[...LINE].length} characters, over the 180 limit`);
}

// Write the upgrade exactly as stated — the grader compares the
// file's text, so no trailing decoration is added here.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
console.log(LINE);
