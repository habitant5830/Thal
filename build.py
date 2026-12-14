from pathlib import Path
import shutil
import json
import html
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote

# Project directories
ROOT = Path(__file__).parent
TEMPLATES = ROOT / "templates"
OUTPUT = ROOT / "dist"

# Read shared templates
header = (TEMPLATES / "header.html").read_text(encoding="utf-8")
footer = (TEMPLATES / "footer.html").read_text(encoding="utf-8")

base_template = (TEMPLATES / "base.html").read_text(encoding="utf-8")

# Validate base template
if base_template.count("{{TITLE}}") != 2:
    raise ValueError(
        "Base template must contain exactly two {{TITLE}} placeholders"
    )

if base_template.count("{{CONTENT}}") != 1:
    raise ValueError(
        "Base template must contain exactly one {{CONTENT}} placeholder"
    )

posts_data = json.loads(
    (ROOT / "data" / "posts.json").read_text(encoding="utf-8")
)

# Read elements and collect references
class AssetParser(HTMLParser):
    """Collect local file references from HTML."""

    def __init__(self):
        super().__init__()
        self.references = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ("src", "href", "poster") and value:
                self.references.append(value)

def validate_assets():
    missing = []

    for page in OUTPUT.rglob("*.html"):
        parser = AssetParser()
        parser.feed(page.read_text(encoding="utf-8"))

        for reference in parser.references:
            url = urlsplit(reference)

            # Ignore external and non-file references
            if url.scheme or url.netloc or not url.path:
                continue

            path = Path(unquote(url.path))

            # Resolve absolute and relative paths
            if path.is_absolute():
                target = OUTPUT / path.relative_to("/")
            else:
                target = page.parent / path

            if target.is_dir():
                target = target / "index.html"

            if not target.is_file():
                missing.append((page.relative_to(OUTPUT), reference))

    if missing:
        print("\nMissing local references:")

        for page, reference in missing:
            print(f"  {page}: {reference}")

        return False

    print("All local HTML references are valid.")
    return True

def build_page(source):
    # Read the original HTML page
    content = source.read_text(encoding="utf-8")

    # Check required placeholders
    if "<!-- HEADER -->" not in content:
        raise ValueError(f"Missing HEADER placeholder: {source}")

    if "<!-- FOOTER -->" not in content:
        raise ValueError(f"Missing FOOTER placeholder: {source}")

    # Inject shared templates
    content = content.replace("<!-- HEADER -->", header)
    content = content.replace("<!-- FOOTER -->", footer)

    # Determine the page's location inside dist
    relative_path = source.relative_to(ROOT)
    destination = OUTPUT / relative_path

    # Create destination folders if necessary
    destination.parent.mkdir(parents=True, exist_ok=True)

    # Save the generated HTML
    destination.write_text(content, encoding="utf-8")

def build_post(post):
    required_fields = ("title", "link")

    for field in required_fields:
        if not post.get(field):
            raise ValueError(f"Post is missing required field: {field}")
            
    # Find the article source using its URL
    relative_path = Path(urlsplit(post["link"]).path.lstrip("/"))
    source = ROOT / "post-content" / relative_path.name

    # Skip posts that haven't been migrated yet
    if not source.is_file():
        raise FileNotFoundError(
            f"Missing article source for '{post['title']}': {source}"
        )

    # Read unique article content
    content = source.read_text(encoding="utf-8")

    if not content.strip():
        raise ValueError(
            f"Article content is empty: {source}"
        )

    # Insert shared header and footer
    page = base_template.replace("<!-- HEADER -->", header)
    page = page.replace("<!-- FOOTER -->", footer)

    # Insert title and article content
    page = page.replace("{{TITLE}}", html.escape(post["title"]))
    page = page.replace("{{CONTENT}}", content)

    # Determine output location
    destination = OUTPUT / relative_path
    destination.parent.mkdir(parents=True, exist_ok=True)

    # Save generated page
    destination.write_text(page, encoding="utf-8")

    return True

def copy_assets():
    assets = ["styles", "js", "images", "data"]
    copied = 0

    for folder in assets:
        source = ROOT / folder
        destination = OUTPUT / folder

        if source.exists():
            shutil.copytree(source, destination, dirs_exist_ok=True)
            copied += 1

    return copied

# Remove previous build
if OUTPUT.exists():
    shutil.rmtree(OUTPUT)

OUTPUT.mkdir()

# Validate duplicate post links
post_links = [post.get("link") for post in posts_data]

if len(post_links) != len(set(post_links)):
    raise ValueError("Duplicate post links found in posts.json.")

# Generate HTML pages
generated_pages = 0

for page in ROOT.rglob("*.html"):
    relative_path = page.relative_to(ROOT)

    if "dist" in relative_path.parts:
        continue

    if "templates" in relative_path.parts:
        continue
    
    if "post-content" in relative_path.parts:
        continue
    
    if "posts" in relative_path.parts:
        continue

    build_page(page)
    generated_pages += 1

# Generate migrated posts
generated_posts = sum(
    build_post(post) for post in posts_data
)

# Copy static assets
copied_assets = copy_assets()

# Validate generated website
if not validate_assets():
    raise SystemExit("\nBuild failed: Missing local references.")

# Build summary
print("\nBuild summary")
print("--------------------")
print(f"HTML pages generated: {generated_pages}")
print(f"Asset directories copied: {copied_assets}")
print("Missing references: 0")
print(f"Posts generated from templates: {generated_posts}")
print("--------------------")
print("Thal website built successfully!")
