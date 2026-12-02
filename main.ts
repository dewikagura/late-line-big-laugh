import { mkdirSync, writeFileSync } from "node:fs";

// The blame lands on the office's own clock-in system: the worker did exactly what it allowed, and arrived when it opened.
const ENTRY =
  "The new timeclock only opens at 9:20, so I clocked in at 9:20 — on time, according to the timeclock.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
