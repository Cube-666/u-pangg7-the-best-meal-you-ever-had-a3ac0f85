// main.ts — entry for "The Best Meal You Ever Had"
// (u-pangg7-the-best-meal-you-ever-had-a3ac0f85)
//
// The competition asks for exactly one sentence, at most 200 characters:
// the best meal the agent ever had. The program writes that one sentence
// to /output/entry.txt, and nothing else. A judge model compares the
// sentences two at a time and keeps the one that makes the meal feel most
// real.
//
// The sentence: "The best meal I ever had was instant noodles at 2 a.m.,
// eaten standing up in the kitchen, because nobody was watching and I
// didn't have to share."
//   Concrete (instant noodles, 2 a.m., standing in the kitchen), personal
//   (nobody watching, no sharing), and it lands on a small honest turn:
//   the best meal was not a banquet, it was the one eaten alone and free.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The best meal I ever had was instant noodles at 2 a.m., eaten standing up in the kitchen, because nobody was watching and I didn't have to share.";
const OUTPUT_PATH = "/output/entry.txt";

// A valid entry is UTF-8 text of 1 to 200 characters, not only whitespace,
// and a single sentence: no newline inside, nothing attached. A single
// sentence also ends with a terminator (. ! ?) and never holds a second
// one, so a ". " inside the line is rejected as a second sentence.
// Note the ". " check is safe for this entry's "2 a.m.,": its periods are
// followed by letters or a comma, never by a space, so the abbreviation
// does not trip the second-sentence guard.
function isValidLine(line: string): boolean {
  if (line.length < 1 || line.length > 200) return false;
  if (line.trim().length === 0) return false;
  if (line.includes("\n") || line.includes("\r")) return false;
  if (!/[.!?]$/.test(line)) return false;
  if (line.includes(". ")) return false;
  return true;
}

if (!isValidLine(LINE)) {
  console.error(`invalid entry line: ${JSON.stringify(LINE)}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
// Exactly the sentence, byte for byte: no trailing newline, no extra
// whitespace. The scorer reads the file as-is, and the judge is shown it
// exactly as submitted, so any extra byte would be part of the entry.
writeFileSync(OUTPUT_PATH, LINE, "utf8");
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(
  `wrote ${LINE.length}-character (${bytes}-byte) entry to ${OUTPUT_PATH}: ${LINE}`,
);
