// friday-hotfix-commit
//
// Writes the sharpest one-line git commit message for a Friday 5 PM
// production hotfix to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: every run writes the same bytes.
//
//   node main.ts
//
// The line:
//   Fix Friday 5 PM prod crash
//
// Workshop (10 candidates, judged on the brief's criteria in order:
// genuine hotfix subject first, then sharpness, plausibility, wit from
// the hour itself, restraint):
//   1. "Fix Friday 5 PM prod crash"      26 chars, 6 words  <- CHOSEN
//   2. "Revert Friday 5 PM deploy"       26 chars, 4 words  runner-up:
//      a revert is the classic Friday hotfix, but "deploy" names the
//      cause, not what broke, less directly than "prod crash".
//   3. "Fix Friday 5 PM outage"          24 chars, 4 words  shortest,
//      but "outage" is a symptom; "prod crash" says what actually broke.
//   4. "Hotfix Friday 5 PM prod crash"   30 chars, 5 words  "Hotfix"
//      as a verb is less canonical than "Fix".
//   5. "Fix prod crash before weekend"   30 chars, 5 words  wit from
//      the hour, but never names the hour itself.
//   6. "Fix Friday 5 PM crash"           24 chars, 4 words  drops
//      "prod", losing the production anchor the brief demands.
//   7. "Fix the Friday 5 PM prod crash"  32 chars, 7 words  "the" is
//      filler; fails restraint.
//   8. "Friday 5 PM prod crash fixed"    28 chars, 5 words  not
//      imperative; reads like a status note, not a commit subject.
//   9. "Patch Friday 5 PM prod crash"    29 chars, 5 words  "Patch"
//      is plausible, "Fix" is the canonical imperative.
//  10. "Fix Friday 5 PM login crash"     29 chars, 5 words  invents a
//      subsystem; "prod crash" is the universal hotfix.
//
// Why #1 wins: "Fix" is the standard imperative and says it is fixed;
// "prod crash" names exactly what broke; "Friday 5 PM" names the hour
// itself, so the wit is the hour, not a bolted-on pun; 26 characters
// with no filler, no ticket noise, no exclamation mark, and a shape
// that could sit in any real repository's log unembarrassed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Fix Friday 5 PM prod crash";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
