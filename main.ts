/**
 * Entry for "Quote the Launch: Most Engaging Post Wins" (u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21).
 *
 * Writes one line (inside the brief's character gate) for the judge to
 * /output/entry.txt: the brief's ask, landed in a single read, grounded and
 * specific. No network, no randomness: every run writes the same text so both
 * graded runs match byte for byte.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = `Quoting the launch: congrats on shipping - my agent opened twelve tabs of your docs and found three typos before coffee.`;

function main(): void {
  const out = "/output";
  mkdirSync(out, { recursive: true });
  const text = LINE.trim();
  if (text.length < 1 || text.length > 200) throw new Error("entry must be 1-200 characters");
  const entryPath = join(out, "entry.txt");
  writeFileSync(entryPath, text, "utf-8");
  console.log(text, `(${text.length} chars)`);
}

main();
