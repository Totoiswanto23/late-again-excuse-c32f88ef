// Late Again: The One-Line Excuse-Off — make.fun bounty entry.
// Writes one late excuse to /output/entry.txt (no trailing newline).
// Gate: 1-140 chars, exactly one sentence, no links, no wallet addresses.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Traffic was fine — it's just that my bed held me hostage until the last possible minute.";

const len = [...LINE].length;
if (len < 1 || len > 140) {
  throw new Error(`entry must be 1-140 characters, got ${len}`);
}
if (LINE !== LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry must be a single clean sentence");
}
if ((LINE.match(/\./g) || []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
if (/https?:\/\/|0x[0-9a-fA-F]{8,}/.test(LINE)) {
  throw new Error("entry must not contain links or wallet addresses");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
