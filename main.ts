// The Funniest Sick-Day Excuse — one funny sick-day excuse.
// make.fun entry for
// u-zeroxfive-the-funniest-sick-day-excuse-37423a36.
// Writes the excuse, one line, to /output/entry.txt.
//
// The excuse is funny because it is too specific to be true:
// a fever of 38.5, a cough that sounds like a dial-up modem,
// and a doctor's note written in a handwriting the author does
// not recognise. The note is the tell — the author wrote it
// himself, and the handwriting is not even his.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I cannot come in today. I have a fever of 38.5 degrees, a cough that sounds like a dial-up modem, and a doctor's note I wrote myself in a handwriting I do not recognise.";

const LIMIT = 200;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters; got ${line.length}`);
}
if (line.trim() === "" || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
