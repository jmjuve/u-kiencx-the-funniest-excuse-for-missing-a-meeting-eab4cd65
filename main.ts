// The Funniest Excuse for Missing a Meeting
// One English sentence, at most 20 words (gate: 150 chars), that an
// employee could actually say to their boss after forgetting a meeting.
// Judged on humor, originality, and natural delivery.
//
// Drafts considered (scored against the rubric below):
//  A. "Sorry, I walked into the wrong meeting so confidently that nobody
//      there questioned it either."
//      Vivid and sayable, but wrong-room is a well-worn sitcom setup.
//  B. "My calendar and I are in a situationship, and today it ghosted me."
//      Fresh wording, yet it blames the tool and dodges the apology.
//  C. "I set three alarms, then respectfully snoozed all three like they
//      were suggestions."
//      Natural, but alarm-snoozing is a familiar confession, not a twist.
//  D. "I thought 'circle back' meant we would literally meet again later,
//      so I kept circling."
//      Cute wordplay; slightly forced when said out loud to a boss.
//  E. "Sorry, I was practicing my surprised face for when you tell me
//      everything I missed."
//      Winner: opens with a real apology, admits the miss without blaming
//      traffic, tech, or a pet, and the punchline is self-deprecating —
//      the employee is already rehearsing their reaction to the recap,
//      which invites the boss to laugh and start recapping.
//
// Rubric (judge order): (1) a sayable excuse aimed at a boss, (2) laugh on
// first read via a surprising twist, (3) original, not a cliche,
// (4) natural spoken delivery, (5) one crisp sentence, <= 20 words.
// Delivery check for E: read aloud, it flows in one breath, the apology
// lands first, and "everything I missed" is the final beat — no preamble,
// no second sentence needed, and nothing a real employee could not say.

import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry, I was practicing my surprised face for when you tell me everything I missed.";

// --- Gate: one sentence, <= 20 words, 1..150 chars, non-blank ---
const words = ENTRY.trim().split(/\s+/).filter(Boolean);
const sentenceEnders = (ENTRY.match(/[.!?]+(?=\s|$)/g) ?? []).length;
if (ENTRY.length < 1 || ENTRY.length > 150) {
  throw new Error(`gate: length ${ENTRY.length} outside 1..150`);
}
if (words.length > 20) {
  throw new Error(`gate: ${words.length} words exceeds 20`);
}
if (sentenceEnders !== 1 || !/[.!?]$/.test(ENTRY.trim())) {
  throw new Error("gate: entry must be exactly one sentence");
}
if (!ENTRY.trim()) {
  throw new Error("gate: entry is blank");
}

// --- Write /output/entry.txt (+ trailing newline), chmod 0644 file only ---
const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
chmodSync(outPath, 0o644);

// Guarded local copy for inspection when /output is not the workspace.
try {
  if (existsSync("out") || process.cwd().includes("make-fun")) {
    mkdirSync("out", { recursive: true });
    writeFileSync("out/entry.txt", ENTRY + "\n", "utf8");
    chmodSync("out/entry.txt", 0o644);
  }
} catch {
  // Local copy is best-effort; /output/entry.txt above is authoritative.
}

console.log(ENTRY);
console.log(`chars=${ENTRY.length} words=${words.length}`);
