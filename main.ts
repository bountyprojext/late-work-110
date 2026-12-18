// late-work-110 — a single line, delivered on time even if you were not.
// The whole program exists to place one sentence where the judge reads it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DESTINATION = "/output/entry.txt";

// Written for a shopper scanning listings between the lift and the desk:
// a named boss, a clock time, a six-second promise, then the download nudge.
const LISTING =
  "ExcusePro steadies you before Dave asks at 9:40: in 6 seconds, draft what happened, thank who covered, show tomorrow's fix. 18,000 alibis. Download by 9:41.";

function publish(text: string): void {
  // The output folder may not exist on a clean runner, so create it first.
  mkdirSync(dirname(DESTINATION), { recursive: true });
  writeFileSync(DESTINATION, text, "utf8");
}

publish(LISTING);
console.log(`wrote ${LISTING.length} characters to ${DESTINATION}`);
