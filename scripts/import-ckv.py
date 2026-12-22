from html.parser import HTMLParser
from urllib.parse import urljoin
from pathlib import Path
import json
import sys

BASE = "https://wanocapy.github.io/ChickenKingsVault/"

class CatalogParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.entries = []
        self.entry = None
        self.in_title = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a" and "game-link" in attrs.get("class", "").split():
            self.entry = {"url": attrs.get("href", ""), "img": "", "name": ""}
        elif self.entry is not None:
            if tag == "img":
                self.entry["img"] = attrs.get("src", "")
            elif tag == "div":
                self.in_title = True

    def handle_data(self, data):
        if self.entry is not None and self.in_title:
            self.entry["name"] += data

    def handle_endtag(self, tag):
        if tag == "div":
            self.in_title = False
        elif tag == "a" and self.entry is not None:
            entry = self.entry
            name = entry["name"].strip()
            if name and entry["url"] and entry["img"]:
                self.entries.append({
                    "name": name,
                    "img": urljoin(BASE, entry["img"]),
                    "url": urljoin(BASE, entry["url"]),
                    "store": "ckv",
                })
            self.entry = None
            self.in_title = False

if __name__ == "__main__":
    parser = CatalogParser()
    parser.feed(Path(sys.argv[1]).read_text(encoding="utf-8-sig"))
    if not parser.entries:
        raise SystemExit("No game entries found")
    Path(sys.argv[2]).write_text(
        json.dumps(parser.entries, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Imported {len(parser.entries)} entries")
