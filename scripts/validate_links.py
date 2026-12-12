
#!/usr/bin/env python3

import argparse
import re
from collections import defaultdict
from difflib import get_close_matches
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


def find_project_root():
    current = Path(__file__).resolve().parent

    for directory in (current, *current.parents):
        if (directory / "index.html").is_file():
            return directory

    raise RuntimeError(
        "Could not locate project root (index.html not found)."
    )


ROOT = find_project_root()

SKIP_DIRS = {
    ".git",
    "__pycache__",
    ".venv",
    "venv",
    "node_modules",
}

HTML_EXTENSIONS = {".html", ".htm"}

HTML_ATTRIBUTES = {
    "href",
    "src",
    "poster",
    "action",
    "formaction",
    "xlink:href",
}

CSS_URL_PATTERN = re.compile(
    r"""url\(\s*(['"]?)(.*?)\1\s*\)""",
    re.IGNORECASE,
)

CSS_IMPORT_PATTERN = re.compile(
    r"""@import\s+(?:url\()?['"]([^'"]+)['"]""",
    re.IGNORECASE,
)

# Only match quoted, root-relative paths with ordinary URL characters.
# This intentionally avoids attempting to interpret arbitrary JS expressions.
JS_PATH_PATTERN = re.compile(
    r"""(['"])(/(?!/)[A-Za-z0-9._~!$&()*+,;=:@%/?#-]*)\1"""
)


class HTMLLinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.references = []
        self.ids = set()
        self.in_style = False

    def add_reference(self, value, kind, line=None):
        if value:
            self.references.append({
                "value": value.strip(),
                "kind": kind,
                "line": line or self.getpos()[0],
            })

    def handle_starttag(self, tag, attrs):
        line = self.getpos()[0]
        attrs = dict(attrs)

        element_id = attrs.get("id")
        element_name = attrs.get("name")

        if element_id:
            self.ids.add(element_id)

        if element_name:
            self.ids.add(element_name)

        for attribute in HTML_ATTRIBUTES:
            value = attrs.get(attribute)

            if value:
                self.add_reference(value, attribute, line)

        srcset = attrs.get("srcset")

        if srcset:
            for item in srcset.split(","):
                parts = item.strip().split()

                if parts:
                    self.add_reference(parts[0], "srcset", line)

        style = attrs.get("style")

        if style:
            extract_css_references(
                style,
                self.references,
                line,
            )

        if tag.lower() == "style":
            self.in_style = True

    def handle_endtag(self, tag):
        if tag.lower() == "style":
            self.in_style = False

    def handle_data(self, data):
        if self.in_style:
            extract_css_references(
                data,
                self.references,
                self.getpos()[0],
            )


def extract_css_references(content, references, base_line=1):
    patterns = (
        (CSS_URL_PATTERN, "CSS URL", 2),
        (CSS_IMPORT_PATTERN, "CSS import", 1),
    )

    for pattern, kind, group in patterns:
        for match in pattern.finditer(content):
            value = match.group(group).strip()

            if not value:
                continue

            line = base_line + content.count(
                "\n", 0, match.start()
            )

            references.append({
                "value": value,
                "kind": kind,
                "line": line,
            })


def get_project_files():
    files = []

    for path in ROOT.rglob("*"):
        if any(part in SKIP_DIRS for part in path.parts):
            continue

        if path.is_file():
            files.append(path)

    return sorted(files)


def print_inventory(files):
    folders = defaultdict(list)

    for path in files:
        relative = path.relative_to(ROOT)
        folders[relative.parent].append(relative.name)

    print("\nPROJECT FILE INVENTORY")
    print("=" * 65)

    for folder in sorted(folders, key=str):
        print(f"\n{folder}/")

        for filename in folders[folder]:
            print(f"  {filename}")

    print("\n" + "=" * 65)
    print(f"Files: {len(files)}")
    print(f"Folders: {len(folders)}")


def collect_html_ids(files):
    id_cache = {}

    for path in files:
        if path.suffix.lower() not in HTML_EXTENSIONS:
            continue

        try:
            parser = HTMLLinkParser()
            parser.feed(path.read_text(encoding="utf-8"))
            id_cache[path.resolve()] = parser.ids

        except (OSError, UnicodeDecodeError) as error:
            print(f"Warning: Could not read {path}: {error}")

    return id_cache


def collect_references(files):
    references = []

    for path in files:
        extension = path.suffix.lower()

        try:
            content = path.read_text(encoding="utf-8")

        except (OSError, UnicodeDecodeError):
            continue

        if extension in HTML_EXTENSIONS:
            parser = HTMLLinkParser()
            parser.feed(content)

            for reference in parser.references:
                references.append((path, reference))

        elif extension == ".css":
            extracted = []
            extract_css_references(content, extracted)

            for reference in extracted:
                references.append((path, reference))

        elif extension == ".js":
            for match in JS_PATH_PATTERN.finditer(content):
                value = match.group(2)

                line = content.count(
                    "\n", 0, match.start()
                ) + 1

                references.append((
                    path,
                    {
                        "value": value,
                        "kind": "JavaScript path",
                        "line": line,
                    },
                ))

    return references


def resolve_local_path(source, value):
    parsed = urlsplit(value)

    if parsed.scheme or parsed.netloc:
        return None, None

    path = unquote(parsed.path)
    fragment = unquote(parsed.fragment)

    if not path:
        return source.resolve(), fragment

    if path.startswith("/"):
        target = ROOT / path.lstrip("/")
    else:
        target = source.parent / path

    target = target.resolve()

    if target.is_dir():
        target = target / "index.html"

    elif not target.suffix and path.endswith("/"):
        target = target / "index.html"

    return target, fragment


def get_suggestions(target):
    if target.exists():
        return []

    parent = target.parent

    if not parent.is_dir():
        return []

    candidates = [
        path.name
        for path in parent.iterdir()
        if path.is_file()
    ]

    matches = get_close_matches(
        target.name,
        candidates,
        n=3,
        cutoff=0.55,
    )

    return matches


def validate_references(references, id_cache):
    broken_files = []
    relative = []
    checked = 0
    external = 0

    for source, reference in references:
        value = reference["value"]
        parsed = urlsplit(value)

        if parsed.scheme or parsed.netloc or value.startswith("//"):
            external += 1
            continue

        if not parsed.path and not parsed.fragment:
            continue

        if parsed.path and not parsed.path.startswith("/"):
            relative.append({
                "source": source,
                "reference": reference,
            })

        target, fragment = resolve_local_path(source, value)

        if target is None:
            continue

        checked += 1

        if not target.is_file():
            broken_files.append({
                "source": source,
                "reference": reference,
                "reason": "Target file not found",
                "target": target,
                "suggestions": get_suggestions(target),
            })
            continue

        if fragment and target.suffix.lower() in HTML_EXTENSIONS:
            target_ids = id_cache.get(target)

            if target_ids is not None and fragment not in target_ids:
                broken_files.append({
                    "source": source,
                    "reference": reference,
                    "reason": "Target fragment not found",
                    "target": target,
                    "suggestions": [],
                })

    return broken_files, relative, checked, external


def group_by_file(items):
    grouped = defaultdict(list)

    for item in items:
        source = item["source"]
        grouped[source.relative_to(ROOT)].append(item)

    return grouped


def print_grouped_issues(title, items, show_problem=False):
    print(f"\n{title}")
    print("-" * 65)

    if not items:
        print("  No issues found.")
        return

    grouped = group_by_file(items)

    for filename in sorted(grouped, key=str):
        print(f"\n{filename}")

        for item in sorted(
            grouped[filename],
            key=lambda entry: entry["reference"]["line"],
        ):
            reference = item["reference"]

            print(f"  Line {reference['line']}")
            print(f"    Type: {reference['kind']}")
            print(f"    Reference: {reference['value']}")

            if show_problem:
                print(f"    Problem: {item['reason']}")
                print(f"    Expected: {item['target']}")

                if item["suggestions"]:
                    print(
                        "    Possible matches: "
                        + ", ".join(item["suggestions"])
                    )

            print()


def main():
    parser = argparse.ArgumentParser(
        description="Validate local links and resources in Thal."
    )

    parser.add_argument(
        "--inventory-only",
        action="store_true",
        help="Print the project file inventory only.",
    )

    args = parser.parse_args()

    files = get_project_files()

    if args.inventory_only:
        print_inventory(files)
        return

    id_cache = collect_html_ids(files)
    references = collect_references(files)

    broken, relative, checked, external = validate_references(
        references,
        id_cache,
    )

    broken_links = [
        item for item in broken
        if item["reason"] == "Target file not found"
    ]

    broken_fragments = [
        item for item in broken
        if item["reason"] == "Target fragment not found"
    ]

    issue_categories = sum(bool(items) for items in (
        broken_links,
        broken_fragments,
        relative,
    ))

    total_issues = (
        len(broken_links)
        + len(broken_fragments)
        + len(relative)
    )

    print("\nTHAL PROJECT VALIDATOR")
    print("=" * 65)

    print_grouped_issues(
        "[1] BROKEN LOCAL LINKS",
        broken_links,
        show_problem=True,
    )

    print_grouped_issues(
        "[2] BROKEN HTML FRAGMENTS",
        broken_fragments,
        show_problem=True,
    )

    print_grouped_issues(
        "[3] NON-ROOT-RELATIVE PATHS",
        relative,
    )

    print("\n" + "=" * 65)
    print("SUMMARY")
    print("=" * 65)

    print(f"Files scanned:              {len(files)}")
    print(f"References discovered:      {len(references)}")
    print(f"Local references checked:   {checked}")
    print(f"External references skipped:{external:>6}")
    print()
    print(f"Broken local links:         {len(broken_links)}")
    print(f"Broken HTML fragments:      {len(broken_fragments)}")
    print(f"Non-root-relative paths:    {len(relative)}")
    print("-" * 65)
    print(f"Issue categories:           {issue_categories}")
    print(f"Total reported issues:      {total_issues}")
    print("=" * 65)

    if total_issues:
        print("Validation completed with issues.")
        raise SystemExit(1)

    print("Validation completed. No issues found.")


if __name__ == "__main__":
    main()
