// Funniest Loading Screen Tip for Real Life Wins
// One loading screen tip for surviving everyday adult life:
// a single sentence of at most 25 words, written to /output/entry.txt.
//
// The chore is changing a duvet cover, the one household ritual where
// the correct technique and total defeat look exactly the same. The
// tip opens as a real tutorial -- inside out, far corners, shake is
// genuinely how you do it -- and then the fake helpfulness collapses
// into the familiar ending: briefly living inside the bedding.

import { writeFileSync } from "node:fs";

// The three beats of the line, kept apart so each can be weighed
// against the judge's brief on its own.
const label = "Tip:";
const tutorial =
  "Turn the duvet cover inside out, grab the far corners, and shake";
const collapse = "you will still end up inside it like a haunted tent";

const tip = `${label} ${tutorial}; ${collapse}.`;

// Gate and brief, checked before anything is written: UTF-8 text of
// 1 to 160 characters, one sentence, at most 25 words.
const words = tip.split(/\s+/).filter((word) => word.length > 0);
const sentences = tip.split(/[.!?]+/).filter((part) => part.trim().length > 0);

if (tip.length < 1 || tip.length > 160) {
  throw new Error(`tip is ${tip.length} characters, gate allows 1 to 160`);
}
if (words.length > 25) {
  throw new Error(`tip is ${words.length} words, brief allows at most 25`);
}
if (sentences.length !== 1) {
  throw new Error(`tip has ${sentences.length} sentences, brief wants one`);
}
if (!tip.startsWith("Tip:")) {
  throw new Error("tip lost its loading screen label");
}
if (!/\byou\b/i.test(tip)) {
  throw new Error("tip lost its second person");
}

writeFileSync("/output/entry.txt", tip + "\n", "utf8");

console.log(`${words.length} words, ${tip.length} characters`);
console.log(tip);
