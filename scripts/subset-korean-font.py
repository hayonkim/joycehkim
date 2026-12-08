#!/usr/bin/env python3
"""
Rebuild the subset Korean webfonts from the built site.

The site ships Pretendard subset to the characters it actually uses, so the
Korean copy never falls back to the system font. Run this after any Korean text
change, then commit the new woff2 files.

    npm run build
    python3 scripts/subset-korean-font.py

It reads every prerendered page in .next/server/pages, collects the characters,
and writes public/fonts/Pretendard-{Regular,Medium,SemiBold}.woff2.

Source fonts: the full Pretendard OTFs are downloaded once into
.tmp-fonts/ if they are not there. They are not committed.
"""

import pathlib
import subprocess
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ROOT / ".next" / "server" / "pages"
OUT = ROOT / "public" / "fonts"
SRC_DIR = ROOT / ".tmp-fonts"
WEIGHTS = ("Regular", "Medium", "SemiBold")
SOURCE_URL = (
    "https://raw.githubusercontent.com/orioncactus/pretendard/main/"
    "packages/pretendard/dist/public/static/Pretendard-{weight}.otf"
)

# punctuation and symbols the layout relies on, even when a page does not use them
EXTRA = (
    " "
    "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"
    "·—–…‘’“”×→↗←↑↓"
    "〈〉《》「」『』"
    "©®°"
)


def collect_characters() -> str:
    if not PAGES.is_dir():
        sys.exit(f"{PAGES} not found — run `npm run build` first.")
    chars = set(EXTRA)
    pages = sorted(PAGES.rglob("*.html"))
    if not pages:
        sys.exit(f"no prerendered html in {PAGES} — run `npm run build` first.")
    for page in pages:
        chars.update(page.read_text(encoding="utf-8"))
    # strings that only render after an interaction (the island panel, the
    # language switch, aria labels) are not in the prerendered html
    for source in sorted((ROOT / "src").rglob("*")):
        if source.suffix in {".ts", ".tsx", ".css"}:
            chars.update(source.read_text(encoding="utf-8"))
    # keep the set deterministic; drop control characters
    return "".join(sorted(c for c in chars if c.isprintable()))


def ensure_source(weight: str) -> pathlib.Path:
    SRC_DIR.mkdir(exist_ok=True)
    path = SRC_DIR / f"Pretendard-{weight}.otf"
    if not path.exists():
        url = SOURCE_URL.format(weight=weight)
        print(f"downloading {url}")
        urllib.request.urlretrieve(url, path)
    return path


def main() -> None:
    text = collect_characters()
    hangul = sum(1 for c in text if "\uac00" <= c <= "\ud7a3")
    print(f"{len(text)} characters ({hangul} Hangul)")

    OUT.mkdir(parents=True, exist_ok=True)
    SRC_DIR.mkdir(exist_ok=True)
    text_file = SRC_DIR / "charset.txt"
    text_file.write_text(text, encoding="utf-8")

    for weight in WEIGHTS:
        source = ensure_source(weight)
        target = OUT / f"Pretendard-{weight}.woff2"
        subprocess.run(
            [
                "pyftsubset",
                str(source),
                f"--text-file={text_file}",
                "--flavor=woff2",
                "--layout-features=kern,liga,calt,clig,locl,mark,mkmk,ccmp",
                "--no-hinting",
                "--name-IDs=1,2,3,4,5,6",
                f"--output-file={target}",
            ],
            check=True,
        )
        print(f"{target.name}: {target.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
