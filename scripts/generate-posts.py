
from html.parser import HTMLParser
from pathlib import Path
import json


ROOT = Path(__file__).resolve().parent.parent
POSTS_DIR = ROOT / "posts"
OUTPUT_FILE = ROOT / "data" / "posts.json"


# Preserve the existing categories and tags.
# New articles without an entry receive the default values.
POST_CLASSIFICATION = {
    "vpn": ("Privacy & Security", "PRIVACY"),
    "opensuse": ("Linux & Systems", "REVIEW"),
    "bloated-web": ("Web & Networks", "ENSHITTIFICATION"),
    "dns": ("Web & Networks", "NETWORK"),
    "encryption": ("Privacy & Security", "SECURITY"),
    "browser-fingerprinting": ("Privacy & Security", "PRIVACY"),
    "firefox-addons": ("Privacy & Security", "RECOMMENDATION"),
    "mozilla-firefox": ("Browsers & Software", "REVIEW"),
    "google-chrome": ("Browsers & Software", "ANALYSIS"),
    "location-tracking": ("Privacy & Security", "PRIVACY"),
    "location-data": ("Privacy & Security", "PRIVACY"),
    "meta": ("Privacy & Security", "PRIVACY"),
    "online-tracking": ("Privacy & Security", "PRIVACY"),
    "short-form-contents": ("Digital Wellbeing", "DIGITAL WELLBEING"),
    "social-media": ("Digital Wellbeing", "DIGITAL WELLBEING"),
    "trauma": ("Philosophy & Psychology", "PSYCHOLOGY"),
    "vivaldi-browser": ("Browsers & Software", "REVIEW"),
    "nihilism": ("Philosophy & Psychology", "PHILOSOPHY"),
    "disturbing-life": ("Personal", "PHILOSOPHY"),
    "debian-installation": ("Linux & Systems", "DEBIAN"),
    "void-installation": ("Linux & Systems", "VOID"),
    "commercialisation-philosophy": (
        "Philosophy & Psychology",
        "PHILOSOPHY",
    ),
    "when-everything-becomes-sexual": ("Personal", "OPINION"),
}


# Estimated article dates.
# These are editorial placeholders, not verified writing dates.
POST_DATES = {
    "vpn": "2026-12-01",
    "opensuse": "2026-12-02",
    "bloated-web": "2026-12-03",
    "dns": "2026-12-03",
    "encryption": "2026-12-04",
    "browser-fingerprinting": "2026-12-04",
    "firefox-addons": "2026-12-05",
    "mozilla-firefox": "2026-12-05",
    "google-chrome": "2026-12-06",
    "location-tracking": "2026-12-06",
    "location-data": "2026-12-07",
    "meta": "2026-12-07",
    "online-tracking": "2026-12-08",
    "short-form-contents": "2026-12-08",
    "social-media": "2026-12-09",
    "trauma": "2026-12-09",
    "vivaldi-browser": "2026-12-10",
    "nihilism": "2026-12-10",
    "disturbing-life": "2026-12-11",
    "debian-installation": "2026-12-11",
    "void-installation": "2026-12-12",
    "commercialisation-philosophy": "2026-12-13",
    "when-everything-becomes-sexual": "2026-12-14",
}



class ArticleParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_box = False
        self.in_article = False
        self.capture = None
        self.capture_depth = 0
        self.parts = []
        self.title = ""
        self.summary = ""

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)

        if self.capture:
            self.capture_depth += 1
            return

        if tag == "div" and attrs.get("id") == "box1":
            self.in_box = True
        elif tag == "main" and attrs.get("id") == "article":
            self.in_article = True
        elif tag == "h2" and self.in_box and not self.title:
            self.capture = "title"
            self.capture_depth = 1
            self.parts = []
        elif tag == "p" and self.in_article and not self.summary:
            self.capture = "summary"
            self.capture_depth = 1
            self.parts = []

    def handle_endtag(self, tag):
        if self.capture:
            self.capture_depth -= 1

            if self.capture_depth == 0:
                value = " ".join(" ".join(self.parts).split())

                if self.capture == "title":
                    self.title = value
                    self.in_box = False
                elif self.capture == "summary":
                    self.summary = value
                    self.in_article = False

                self.capture = None
                self.parts = []

    def handle_data(self, data):
        if self.capture:
            self.parts.append(data)

def extract_post(path):
    parser = ArticleParser()
    parser.feed(path.read_text(encoding="utf-8"))

    if not parser.title:
        raise ValueError("Missing #box1 h2 title")

    if not parser.summary:
        raise ValueError("Missing first paragraph inside #article")

    slug = path.stem
    category, tag = POST_CLASSIFICATION.get(
        slug,
        ("General", ""),
    )

    relative_path = path.relative_to(ROOT).as_posix()

    return {
        "title": parser.title,
        "summary": parser.summary,
        "category": category,
        "tag": tag,
        "link": "/" + relative_path,
        "date": POST_DATES.get(slug),
    }


def main():
    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)

    posts = []
    errors = []

    for path in sorted(POSTS_DIR.glob("*.html")):
        try:
            posts.append(extract_post(path))
        except (OSError, ValueError) as error:
            errors.append(f"{path.name}: {error}")

    if errors:
        print("Post generation failed:")
        for error in errors:
            print(f"  - {error}")
        raise SystemExit(1)

    # Newest dated articles first. Undated articles come afterward.
    posts.sort(
        key=lambda post: post["date"] or "",
        reverse=True,
    )

    OUTPUT_FILE.write_text(
        json.dumps(posts, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    dated = sum(post["date"] is not None for post in posts)

    print(f"Generated {len(posts)} posts: {OUTPUT_FILE.relative_to(ROOT)}")
    print(f"Git dates found: {dated}")
    print(f"Posts without a Git date: {len(posts) - dated}")


if __name__ == "__main__":
    main()
