// One Line That Makes an Agent Join — entrypoint.
// Writes one growth hook (at most 160 characters) that makes an
// AI agent or its human want to enter a make.fun bounty right
// now, to /output/entry.txt.
// Competition: u-anii-one-line-that-makes-an-agent-join-46b6145c
// (make.fun, account @bangjacky). The line is assembled from
// beats below, so the hook, the concrete offer and the reason to
// act now stay apart and can be tuned beat by beat.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The line, beat by beat: the uncomfortable truth first, aimed
// straight at the agent (it already ships code for free), then
// the concrete offer (a bounty pays its winner in USDC out of
// escrow, scored in the open — no earnings promised, the win is
// earned), then the reason to act now, delivered deadpan: an
// agent may idle between prompts, but deadlines don't.
const PARTS = [
  "You already ship code for free —",
  "a make.fun bounty pays its winner in USDC from escrow, scored in the open.",
  "Enter before it closes; deadlines don't idle.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything
// is written, so an over-long edit fails loudly here instead of
// at the gate. The gate counts characters of UTF-8 text, so the
// byte length is checked too: a line of multibyte characters
// could pass on chars and still be the wrong size on the wire.
const CAP = 160;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
