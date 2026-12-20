// Wi-Fi Dies, One Sentence: The Funny Backup Plan
//
// Five original candidate lines written for this bounty:
//
// 1. "When the Wi-Fi dies, we reboot the router, then reboot ourselves:
//    lights off, snacks out, and suddenly everyone remembers how to
//    talk to each other like it's 1997."
// 2. "Backup plan: I unplug the router, plug it back in with the
//    confidence of a surgeon, then blame the cat while everyone
//    hotspots off my phone and drains it to 2%."
// 3. "If the Wi-Fi dies completely, we declare a household emergency,
//    ration the last phone hotspot like wartime butter, and lose the
//    password argument to Dad, who swears it's still 'admin123'."
// 4. "Plan B is moving the whole family to the cafe with free Wi-Fi,
//    ordering one small tea for five people, and pretending we came
//    for the ambience."
// 5. "When the Wi-Fi dies, I become the router: standing in the hallway
//    with my phone held high while the whole house yells, 'Don't move
//    — you're the internet now!'"
//
// Self-review: #1 is warm but the 1997-talk-to-each-other punchline is
// well-worn. #2 has a good surgeon image but stacks three jokes and
// blurs. #3's wartime-butter rationing is fun, yet the password tail
// wanders off-subject. #4 is a clean scene but the backup plan is
// someone else's Wi-Fi, not ours. #5 wins: it is the sharpest single
// image, squarely on the backup-plan subject (a human hotspot), and
// the shouted punchline lands in one beat with no setup wasted.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "When the Wi-Fi dies, I become the router: standing in the hallway with my phone held high while the whole house yells, 'Don't move — you're the internet now!'";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line: no newline or carriage return allowed.");
  }
  if (/https?:\/\//i.test(line) || /\bwww\./i.test(line)) {
    throw new Error("Entry must not contain a URL (http://, https://, or www.).");
  }
  if (/@[A-Za-z0-9_]+/.test(line)) {
    throw new Error("Entry must not contain an @account-name mention.");
  }
  const count = [...line].length;
  if (count < 1 || count > 240) {
    throw new Error(`Entry must be 1-240 characters, got ${count}.`);
  }
}

function main(): void {
  validate(LINE);
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(LINE);
  console.log(`Characters: ${[...LINE].length}`);
}

main();
