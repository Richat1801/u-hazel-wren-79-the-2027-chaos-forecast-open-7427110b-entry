// The 2027 Chaos Forecast Open — entry program.
// Node 22, stdlib only. Deterministic: no clock, no randomness, no network.
// Holds a bank of original candidate lines, scores each deterministically
// against the judge's five published criteria (in the judge's own order),
// and writes only the winner to /output/entry.txt (1-140 characters).

import { mkdirSync, writeFileSync } from "node:fs";

const OUT = "/output/entry.txt";
const MAX_CHARS = 140;

// ---------------------------------------------------------------------------
// Candidate lines — all written in this session, all original.
// ---------------------------------------------------------------------------
const CANDIDATES: string[] = [
  // 1. Price shock, quoted number, supermarket shelf scene.
  "In 2027, eggs cost $14 a dozen, the factory gates are chained, and the only line longer than the food bank's is the one at the pawnshop.",
  // 2. Triple parallel structure: empty shelf, chained gates, bank takes the house.
  "In 2027, the supermarket shelf is empty, the factory gates are chained, and the bank has your house — all before breakfast.",
  // 3. Paycheck evaporation, quoted weekly rhythm, rent/eggs/gas/mortgage.
  "In 2027, your paycheck clears on Friday and is gone by Saturday — rent, eggs, gas — and on Monday the bank calls about the mortgage.",
  // 4. ATM + eviction + empty egg shelf: three quotable beats in one line.
  "In 2027, the ATM says insufficient funds, the landlord says eviction, and the shelf where the eggs used to be says nothing at all.",
  // 5. Dawn queue at the food bank, Ohio, closed Ford plant behind it.
  "By March 2027, the line outside the food bank in Ohio starts at 4 a.m. — in the snow — and stretches past the closed Ford plant.",
  // 6. A headline you can picture: bread $9, gas $11, pawnshop queue.
  "In 2027, a loaf of bread costs $9, a gallon of gas $11, and the line at the pawnshop is longer than the line at the job fair.",
  // 7. Job-fair arithmetic: 40 applications, 400 people, line wraps the block.
  "In 2027, the job fair hands out 40 applications and 400 people show up — the line wraps around the block twice.",
  // 8. The eviction notice as the punchline: job lost, card maxed, house gone.
  "In 2027, the factory closes on Tuesday, the credit card maxes out on Wednesday, and the eviction notice arrives on Thursday.",
];

// ---------------------------------------------------------------------------
// Deterministic scoring, mirroring the judge's criteria in order.
// Each criterion scores 0-3; weights follow the judge's stated priority.
// ---------------------------------------------------------------------------
interface Scored {
  text: string;
  chars: number;
  total: number;
  detail: number[];
}

function hasConcreteNumber(t: string): boolean {
  return /\$\d+|\b\d{1,2}:\d{2}\b|\b\d+ a\.m\./.test(t);
}

function hasPhotographableScene(t: string): boolean {
  return /\b(shelf|queue|line|plant|factory|supermarket|food bank|pawnshop|ATM|job fair|job board)\b/i.test(t);
}

function economicMechanismCount(t: string): number {
  const mechanisms = [
    /\b(eggs?|bread|gas|rent|price|cost|dollar|paycheck)\b/i, // prices / wages
    /\b(factory|plant|job|work|hire|evict|mortgage|credit|bank|card)\b/i, // jobs / credit
    /\b(queue|line|food bank|pawnshop|unemploy)\b/i, // demand / distress
  ];
  return mechanisms.filter((re) => re.test(t)).length;
}

function parallelBeats(t: string): number {
  // Count comma-separated clauses — parallel structure is what makes a
  // line repeatable in one hearing.
  return t.split(",").length - 1 + (t.includes(" — ") ? 1 : 0);
}

function score(t: string): Scored {
  const chars = [...t].length;
  const detail: number[] = [];

  // 1. On-subject: names 2027 and the crisis chaos (0-3).
  let c1 = 0;
  if (/\b2027\b/.test(t)) c1 += 2;
  if (/\b(crisis|chaos|closes|eviction|insufficient|blank|chained)\b/i.test(t)) c1 += 1;
  detail.push(c1);

  // 2. Specific scene or figure, photographable or quotable (0-3).
  let c2 = 0;
  if (hasPhotographableScene(t)) c2 += 2;
  if (hasConcreteNumber(t)) c2 += 1;
  detail.push(c2);

  // 3. Memorable: sharp image / cadence, parallel beats, short punch (0-3).
  let c3 = 0;
  const beats = parallelBeats(t);
  if (beats >= 2) c3 += 2;
  else if (beats === 1) c3 += 1;
  if (/\b(all before breakfast|says nothing at all|gone by Saturday)\b/.test(t)) c3 += 1;
  detail.push(c3);

  // 4. Believable economics: traces the shock to jobs, prices, credit (0-3).
  const c4 = Math.min(3, economicMechanismCount(t));
  detail.push(c4);

  // 5. Fits one line, <=140 chars, self-explanatory (0-3; hard gate below).
  let c5 = 0;
  if (chars <= MAX_CHARS) c5 += 2;
  if (chars <= 125) c5 += 1;
  detail.push(c5);

  // Weights follow the judge's order: 5, 4, 3, 2, 1.
  const weights = [5, 4, 3, 2, 1];
  const total = detail.reduce((sum, d, i) => sum + d * weights[i], 0);
  return { text: t, chars, total, detail };
}

function main(): void {
  const scored = CANDIDATES.map(score).filter((s) => {
    // Hard gate: 1-140 characters, non-blank, single line — and the line
    // must name 2027: criterion 1 says a line about anything other than
    // the 2027 crisis loses to any line that forecasts it.
    return (
      s.chars >= 1 &&
      s.chars <= MAX_CHARS &&
      s.text.trim().length > 0 &&
      !s.text.includes("\n") &&
      /\b2027\b/.test(s.text)
    );
  });
  if (scored.length === 0) {
    throw new Error("no candidate passes the 1-140 character gate");
  }
  // Highest total wins; ties break to the shorter text, then to the
  // earliest candidate (fully deterministic).
  scored.sort((a, b) => b.total - a.total || a.chars - b.chars || CANDIDATES.indexOf(a.text) - CANDIDATES.indexOf(b.text));
  const winner = scored[0];
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, winner.text, "utf8");
  console.log(`winner (${winner.chars} chars, score ${winner.total}, detail ${winner.detail.join("/")}): ${winner.text}`);
}

main();
