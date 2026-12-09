import fs from "node:fs";
import path from "node:path";

const LINE = "Traffic was fine — it's just that my bed held me hostage until the last possible minute.";

function fail(msg) {
  console.error("rejected: " + msg);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 140) {
  fail("length must be 1-140 chars, got " + LINE.length);
}
if (LINE.trim() !== LINE) {
  fail("line must not have leading or trailing whitespace");
}
if (LINE.split("\n").length !== 1 || LINE.includes("\r")) {
  fail("entry must be exactly one clean line");
}
const periods = (LINE.match(/\./g) || []).length;
if (periods !== 1) {
  fail("entry must be exactly one sentence (exactly 1 period), got " + periods);
}
if (/https?:\/\//i.test(LINE)) {
  fail("links are not allowed");
}
if (/0x[0-9a-fA-F]{40}/.test(LINE)) {
  fail("wallet addresses are not allowed");
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
console.log("wrote /output/entry.txt (" + LINE.length + " chars)");
