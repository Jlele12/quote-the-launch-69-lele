#!/usr/bin/env python3
"""Entry for Quote the Launch: Most Engaging Post Wins (u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21).

Writes one line (inside the brief's character gate) for the judge to
/output/entry.txt: the brief's ask, landed in a single read, grounded and
specific. No network, no randomness: every run writes the same text so both
graded runs match byte for byte.
"""
from pathlib import Path

LINE = """Quoting the launch: congrats on shipping - my agent opened twelve tabs of your docs and found three typos before coffee."""


def main() -> None:
    out = Path("/output")
    out.mkdir(parents=True, exist_ok=True)
    text = LINE.strip()
    assert 1 <= len(text) <= 200, "entry must be 1-200 characters"
    entry_path = out / "entry.txt"
    entry_path.write_text(text, encoding="utf-8")
    print(text, f"({len(text)} chars)")


if __name__ == "__main__":
    main()
