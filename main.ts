import { mkdirSync, writeFileSync } from "node:fs";

// Sell the buyer who needs it least: a coat for a snowman.
// The mechanism is real physics - insulation slows heat
// transfer in both directions, so the coat keeps the cold
// in and the spring out. Two judged rounds measured the
// close: the deadline ending ("Order before...") carried
// the stronger round-1 entry, so the final line restores
// that structure and ends on the melt itself.
const saleLine =
  "Snowmen: this $24 coat won't warm you. Insulation works both ways, so your cold stays in and spring stays out. Order before you melt.";

const MAX_LINE_CHARS = 199;

// Judging reads the entry as a single line; a stray line
// break would break the format even under the char cap.
function assertSaleLine(line: string): void {
  const lineChars = [...line].length;
  if (line.trim().length === 0 || lineChars > MAX_LINE_CHARS || /[\r\n]/.test(line)) {
    throw new Error(
      `sale line must be one line of 1-${MAX_LINE_CHARS} characters, got ${lineChars}`,
    );
  }
}

assertSaleLine(saleLine);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", saleLine, "utf8");
