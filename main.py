#!/usr/bin/env python3
"""Entry: JSON Cleanup Sprint.

Writes one short text - a complete Node.js 22 solution - to /output/entry.txt.
"""
import os

SOLUTION = """import { readFileSync } from 'node:fs';

const rows = JSON.parse(readFileSync(0, 'utf8'));
const seen = new Set();
const kept = [];
for (const row of rows) {
  if (seen.has(row.id)) continue;
  seen.add(row.id);
  kept.push(row);
}
kept.sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(kept));
"""

OUTPUT_FILE = "entry.txt"


def solution_text():
    """The Node program the judge reads, kept lean and stdlib-only."""
    return SOLUTION.strip() + "\n"


def text_length():
    return len(solution_text())


def main():
    out = os.environ.get("OUTPUT_DIR", "/output")
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, OUTPUT_FILE), "w", encoding="utf-8") as fh:
        fh.write(solution_text())


if __name__ == "__main__":
    main()
