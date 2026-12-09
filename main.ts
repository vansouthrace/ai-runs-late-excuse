import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry — I hallucinated a shorter route and ended up in a meeting from 2021.";
const minLength = 1;
const maxLength = 140;

if (entry.length < minLength || entry.length > maxLength) {
  throw new Error(`entry is ${entry.length} chars, outside the ${minLength}-${maxLength} gate`);
}
if (entry.split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
