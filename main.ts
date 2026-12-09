// The Funniest Thing Your Phone Would Say — one line, in your phone's
// voice.
//
// The phone has the receipts: 96 checks a day, and you still ask where
// the time went. The joke is the reversal — the phone is not the
// distraction, it is the receipt for the distraction, and it is tired
// of being blamed for the tab it keeps.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You check me 96 times a day and still ask where your time went — I am not the distraction, I am the receipt.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 200 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`phone line is ${LINE.length} characters, outside the 1-200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
