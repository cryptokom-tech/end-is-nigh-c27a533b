import { mkdirSync, writeFileSync } from "node:fs";

// Candidates written and judged in the build session against the brief:
// gate = a specific end-of-world day plus a short funny reason; then joke,
// fit between day and reason, invention, and tightness decide.
const candidates = [
  "February 29, 2028: denied a raise after four years of unpaid overtime, the leap day deletes the calendar and clocks out forever.",
  "March 14, 2027: pi's digits finally run out, and a universe built on an irrational number rounds itself down to zero.",
  "June 30, 2027: Earth gets its leap second, spends it on a dramatic pause, and the pause never ends.",
  "November 5, 2027: Guy Fawkes's plot finally clears committee, 422 years late, and the minutes just say 'approved'.",
  "March 15, 2027: the Ides of March send a final invoice for 2,071 years of backstabbing, and Earth can't pay.",
  "January 1, 2028: humanity's resolution to live in the moment works so well that the future is cancelled for lack of interest.",
  "December 25, 2027: the reindeer union strikes for better carrots, deliveries stop, and civilization ends by breakfast.",
  "October 2, 2027: Earth's extended warranty expires at midnight, and the universe declines to renew it.",
];

// The leap-day line wins locally: the date itself is the worker (29 February
// shows up once every four years, hence the unpaid overtime), deleting the
// calendar is the end of the world, and the close lands in one beat.
const entry = candidates[0];

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Refuse to write anything that would fail it.
if (entry.length < 1 || entry.length > 200 || entry.trim() === "") {
  throw new Error(`entry fails the gate: ${entry.length} characters`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
