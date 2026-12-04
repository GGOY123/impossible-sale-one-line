import { mkdirSync, writeFileSync } from "node:fs";

// One sales line for the buyer who needs the product least.
// Kept well under the 199-character cap so the pitch reads
// in a single glance during paired judging.
const saleLine =
  "Snowmen: this $24 coat won't warm you. Insulation works both ways, so your cold stays in and spring stays out. Order while you're still solid.";

const MAX_LINE_CHARS = 199;
const lineChars = [...saleLine].length;

// The entry is judged as a single line, so a stray newline
// would break the format even inside the character cap.
const hasLineBreak = /[\r\n]/.test(saleLine);

if (saleLine.trim().length === 0 || lineChars > MAX_LINE_CHARS || hasLineBreak) {
  throw new Error(
    `sale line must be one line of 1-${MAX_LINE_CHARS} characters, got ${lineChars}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", saleLine, "utf8");
