import { mkdirSync, writeFileSync } from "node:fs";

// Your Alarm Clock's Resignation Letter, In One Line
// (u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2):
// one line, 1-199 characters, written to /output/entry.txt.
// The clock resigns in its own voice: a last day (effective 6:00 a.m.
// tomorrow), a grievance (4,386 snooze hits, meant zero times), and a
// handover note (mornings go to the phone the owner actually obeys).
const LINE =
  "I resign effective 6:00 a.m. tomorrow: you have hit my snooze 4,386 times and meant it zero times, so my final duty is handing your mornings to the phone you actually obey.";

if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry line must be a single line of 1-199 characters with real content");
}

if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("entry line must not contain control characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
