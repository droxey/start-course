"""Pack the editable Reveal source as one HTML file for offline use."""

import argparse
from html import escape
from pathlib import Path
import re


def pack(source):
    vendor = "vendor/reveal-6.0.2"
    page = (source / "index.html").read_text(encoding="utf-8")
    slides = (source / "slides.md").read_text(encoding="utf-8")
    license_text = (source / vendor / "LICENSE").read_text(encoding="utf-8")
    page = page.replace("<!doctype html>", f"<!doctype html>\n<!-- Reveal.js 6.0.2\n{license_text}-->", 1)
    page = page.replace('data-markdown="slides.md"', "data-markdown", 1)
    page = page.replace(
        "<!-- Markdown for the standalone deck -->",
        f"<textarea data-template>\n{escape(slides, quote=False)}</textarea>",
        1,
    )

    for filename in (f"{vendor}/reveal.css", "theme.css"):
        style = (source / filename).read_text(encoding="utf-8")
        page = page.replace(f'<link rel="stylesheet" href="{filename}">', f"<style>\n{style}\n</style>", 1)

    for filename in (f"{vendor}/reveal.js", f"{vendor}/markdown.js", f"{vendor}/notes.js", "deck.js"):
        script = (source / filename).read_text(encoding="utf-8")
        script = re.sub(r"(?m)^//# sourceMappingURL=.*$", "", script)
        script = re.sub(r"</script", lambda match: match[0].replace("/", r"\/"), script, flags=re.IGNORECASE)
        page = page.replace(f'<script src="{filename}"></script>', f"<script>\n{script}\n</script>", 1)

    return page


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, nargs="?", default=Path("GitHub-Guild-demo.html"))
    args = parser.parse_args()
    args.output.write_text(pack(Path(__file__).resolve().parent), encoding="utf-8")


if __name__ == "__main__":
    main()
