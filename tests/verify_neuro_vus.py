#!/usr/bin/env python3
"""
NeuroVUS-Explorer — Comprehensive Verification Gate

Zero external dependencies (Python 3.12 standard library only).
Validates:
  1. Required repository file manifest, LICENSE (MIT 2026), .nojekyll, PWA sw.js & manifest
  2. GitHub Actions workflows (.github/workflows/pages.yml & monthly-sync.yml, Node 24 actions)
  3. HTML5 structural balance, explicit <label for="..."> on every input/select, Zero-CDN, DOM IDs
  4. CSS syntax balance, theme palettes, layout/overflow safety, reduced-motion, @media print & WCAG 2.1 AA (>= 4.5:1)
  5. JS syntax balance, ES module import/export contracts & zero-DOM purity of variantParser.js
  6. JSON / JS / TSV parity & scientific integrity: 13 GTEx + Thalamus (14 regions),
     9 BrainSpan stages, 5 domains, 14 genes, 18 variants, 6 PMIDs, PLP1 postnatal surge, & sync guard.

Exit code: 0 on 100% pass, 1 on any failure.
"""

from __future__ import annotations

import json
import math
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent

VOID_HTML_ELEMENTS = frozenset(
    {
        "area",
        "base",
        "br",
        "col",
        "embed",
        "hr",
        "img",
        "input",
        "link",
        "meta",
        "param",
        "source",
        "track",
        "wbr",
    }
)

EXPECTED_GTEX_REGIONS = [
    "Frontal Cortex BA9",
    "Anterior Cingulate BA24",
    "Cortex",
    "Hippocampus",
    "Amygdala",
    "Caudate",
    "Putamen",
    "Nucleus Accumbens",
    "Hypothalamus",
    "Substantia Nigra",
    "Cerebellar Hemisphere",
    "Cerebellum",
    "Spinal Cord C1",
]

EXPECTED_ALL_REGIONS = [
    "Frontal Cortex BA9",
    "Anterior Cingulate BA24",
    "Cortex",
    "Hippocampus",
    "Amygdala",
    "Caudate",
    "Putamen",
    "Nucleus Accumbens",
    "Hypothalamus",
    "Thalamus",
    "Substantia Nigra",
    "Cerebellar Hemisphere",
    "Cerebellum",
    "Spinal Cord C1",
]

EXPECTED_BRAINSPAN_STAGES = [
    "8–12 PCW",
    "13–21 PCW",
    "24–37 PCW",
    "0–1 yr",
    "2–5 yr",
    "6–11 yr",
    "12–19 yr",
    "20–39 yr",
    "40+ yr",
]

EXPECTED_GENES = [
    "MTOR",
    "DEPDC5",
    "SLC35A2",
    "TSC2",
    "PIK3CA",
    "GFAP",
    "ABCD1",
    "ARSA",
    "PLP1",
    "PSEN1",
    "TARDBP",
    "MAPT",
    "GRN",
    "SCN1A",
]

EXPECTED_DOMAINS = [
    "FCD II Mosaic mTOR",
    "Leukodystrophies",
    "ALS / FTD",
    "Early-Onset Dementia",
    "Epileptic Encephalopathies",
]

EXPECTED_PMIDS = {"32913098", "22031440", "32139519", "32461654", "38057664", "31444548"}


class HTMLAuditor(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.tag_stack: list[tuple[str, int]] = []
        self.errors: list[str] = []
        self.ids: set[str] = set()
        self.classes: set[str] = set()
        self.anchors: list[dict[str, str]] = []
        self.scripts: list[dict[str, str]] = []
        self.links: list[dict[str, str]] = []
        self.media: list[dict[str, str]] = []
        self.labels_for: set[str] = set()
        self.form_controls: list[tuple[str, str]] = []
        self.html_attrs: dict[str, str] = {}

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v if v is not None else "") for k, v in attrs}
        line, _ = self.getpos()
        if tag == "html":
            self.html_attrs = attr_map
        el_id = attr_map.get("id", "").strip()
        if el_id:
            if el_id in self.ids:
                self.errors.append(f"Duplicate HTML id='{el_id}' at line {line}")
            self.ids.add(el_id)
        for cls in attr_map.get("class", "").split():
            self.classes.add(cls)
        if tag == "a":
            self.anchors.append(attr_map)
        elif tag == "script":
            self.scripts.append(attr_map)
        elif tag == "link":
            self.links.append(attr_map)
        elif tag in {"img", "iframe", "source", "video", "audio"}:
            self.media.append({"tag": tag, **attr_map})
        elif tag == "label" and "for" in attr_map:
            self.labels_for.add(attr_map["for"].strip())
        elif tag in {"input", "select", "textarea"}:
            self.form_controls.append((tag, el_id))
        if tag not in VOID_HTML_ELEMENTS:
            self.tag_stack.append((tag, line))

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v if v is not None else "") for k, v in attrs}
        line, _ = self.getpos()
        el_id = attr_map.get("id", "").strip()
        if el_id:
            if el_id in self.ids:
                self.errors.append(f"Duplicate HTML id='{el_id}' at line {line}")
            self.ids.add(el_id)
        for cls in attr_map.get("class", "").split():
            self.classes.add(cls)
        if tag == "link":
            self.links.append(attr_map)
        elif tag in {"img", "iframe", "source"}:
            self.media.append({"tag": tag, **attr_map})
        elif tag in {"input", "select", "textarea"}:
            self.form_controls.append((tag, el_id))

    def handle_endtag(self, tag: str) -> None:
        line, _ = self.getpos()
        if tag in VOID_HTML_ELEMENTS:
            return
        if not self.tag_stack:
            self.errors.append(f"Unexpected closing </{tag}> at line {line}")
            return
        open_tag, open_line = self.tag_stack.pop()
        if open_tag != tag:
            self.errors.append(
                f"Mismatched closing </{tag}> at line {line} for <{open_tag}> opened at line {open_line}"
            )


def srgb_to_linear(channel_255: int) -> float:
    c = channel_255 / 255.0
    return c / 12.92 if c <= 0.04045 else math.pow((c + 0.055) / 1.055, 2.4)


def hex_to_rgb(hex_color: str) -> tuple[int, int, int]:
    cleaned = hex_color.strip().lstrip("#")
    if len(cleaned) == 3:
        cleaned = "".join(ch * 2 for ch in cleaned)
    if len(cleaned) != 6:
        raise ValueError(f"Unsupported hex color: {hex_color}")
    return int(cleaned[0:2], 16), int(cleaned[2:4], 16), int(cleaned[4:6], 16)


def relative_luminance(hex_color: str) -> float:
    r, g, b = hex_to_rgb(hex_color)
    return (
        0.2126 * srgb_to_linear(r)
        + 0.7152 * srgb_to_linear(g)
        + 0.0722 * srgb_to_linear(b)
    )


def contrast_ratio(fg_hex: str, bg_hex: str) -> float:
    l1 = relative_luminance(fg_hex)
    l2 = relative_luminance(bg_hex)
    bright, dark = (l1, l2) if l1 >= l2 else (l2, l1)
    return (bright + 0.05) / (dark + 0.05)


def extract_css_variables(css_text: str, selector_marker: str) -> dict[str, str]:
    idx = css_text.find(selector_marker)
    if idx < 0:
        return {}
    brace_open = css_text.find("{", idx)
    if brace_open < 0:
        return {}
    depth = 0
    block: list[str] = []
    for ch in css_text[brace_open:]:
        if ch == "{":
            depth += 1
            if depth == 1:
                continue
        elif ch == "}":
            depth -= 1
            if depth == 0:
                break
        if depth >= 1:
            block.append(ch)
    body = "".join(block)
    return {
        m.group(1): m.group(2).strip()
        for m in re.finditer(r"(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);", body)
    }


def strip_js_comments(source: str) -> str:
    out: list[str] = []
    i = 0
    n = len(source)
    state = "code"
    while i < n:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < n else ""
        if state == "code":
            if ch == "/" and nxt == "/":
                state = "line_comment"
                i += 2
                continue
            if ch == "/" and nxt == "*":
                state = "block_comment"
                i += 2
                continue
            if ch in ("'", '"', "`"):
                state = ch
                out.append(ch)
                i += 1
                continue
            out.append(ch)
            i += 1
        elif state == "line_comment":
            if ch == "\n":
                state = "code"
                out.append("\n")
            i += 1
        elif state == "block_comment":
            if ch == "*" and nxt == "/":
                state = "code"
                out.append(" ")
                i += 2
            else:
                if ch == "\n":
                    out.append("\n")
                i += 1
        else:
            out.append(ch)
            if ch == "\\" and i + 1 < n:
                out.append(nxt)
                i += 2
                continue
            if ch == state:
                state = "code"
            i += 1
    return "".join(out)


def check_js_balanced_syntax(source: str, label: str) -> list[str]:
    errors: list[str] = []
    stack: list[tuple[str, int, bool]] = []
    pairs = {"(": ")", "[": "]", "{": "}"}
    closers = {")": "(", "]": "[", "}": "{"}
    mode = "CODE"
    template_lines: list[int] = []
    prev_sig = "("
    i = 0
    n = len(source)
    line = 1

    while i < n:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < n else ""

        if mode == "TEMPLATE":
            if ch == "\n":
                line += 1
                i += 1
                continue
            if ch == "\\":
                if nxt == "\n":
                    line += 1
                i += 2
                continue
            if ch == "`":
                template_lines.pop()
                mode = "CODE"
                prev_sig = "`"
                i += 1
                continue
            if ch == "$" and nxt == "{":
                stack.append(("{", line, True))
                mode = "CODE"
                prev_sig = "{"
                i += 2
                continue
            i += 1
            continue

        if ch == "\n":
            line += 1
            i += 1
            continue
        if ch.isspace():
            i += 1
            continue
        if ch == "/" and nxt == "/":
            while i < n and source[i] != "\n":
                i += 1
            continue
        if ch == "/" and nxt == "*":
            i += 2
            while i + 1 < n and not (source[i] == "*" and source[i + 1] == "/"):
                if source[i] == "\n":
                    line += 1
                i += 1
            i += 2
            continue
        if ch in {"'", '"'}:
            quote = ch
            start_line = line
            i += 1
            while i < n and source[i] != quote:
                if source[i] == "\\":
                    i += 2
                    continue
                if source[i] == "\n":
                    errors.append(f"{label}: Unterminated {quote} string at line {start_line}")
                    break
                i += 1
            prev_sig = quote
            i += 1
            continue
        if ch == "`":
            template_lines.append(line)
            mode = "TEMPLATE"
            i += 1
            continue
        if ch == "/" and prev_sig in {"(", ",", "=", ":", "[", "!", "&", "|", "?", "{", "}", ";", "return"}:
            start_line = line
            i += 1
            in_char_class = False
            while i < n:
                rc = source[i]
                if rc == "\\":
                    i += 2
                    continue
                if rc == "[":
                    in_char_class = True
                elif rc == "]":
                    in_char_class = False
                elif rc == "/" and not in_char_class:
                    i += 1
                    while i < n and source[i].isalpha():
                        i += 1
                    break
                elif rc == "\n":
                    errors.append(f"{label}: Unterminated regex literal at line {start_line}")
                    break
                i += 1
            prev_sig = "/"
            continue
        if ch in pairs:
            stack.append((ch, line, False))
            prev_sig = ch
        elif ch in closers:
            if not stack:
                errors.append(f"{label}: Unexpected '{ch}' at line {line}")
            else:
                open_ch, open_line, resumes_tpl = stack.pop()
                if open_ch != closers[ch]:
                    errors.append(
                        f"{label}: Mismatched '{ch}' at line {line} for '{open_ch}' opened at line {open_line}"
                    )
                elif resumes_tpl:
                    mode = "TEMPLATE"
                    i += 1
                    continue
            prev_sig = ch
        elif ch.isalpha():
            word_start = i
            while i < n and (source[i].isalnum() or source[i] == "_"):
                i += 1
            word = source[word_start:i]
            prev_sig = "return" if word == "return" else word[-1]
            continue
        else:
            prev_sig = ch
        i += 1

    for tpl_line in template_lines:
        errors.append(f"{label}: Unterminated template literal opened at line {tpl_line}")
    for open_ch, open_line, _ in stack:
        errors.append(f"{label}: Unclosed '{open_ch}' opened at line {open_line}")
    return errors


def extract_js_exports(source: str) -> set[str]:
    cleaned = strip_js_comments(source)
    exports: set[str] = set()
    for m in re.finditer(
        r"\bexport\s+(?:async\s+)?(?:function|const|let|var|class)\s+([A-Za-z_$][A-Za-z0-9_$]*)",
        cleaned,
    ):
        exports.add(m.group(1))
    for m in re.finditer(r"\bexport\s*\{([^}]*)\}", cleaned, re.S):
        for tok in m.group(1).split(","):
            entry = tok.strip()
            if not entry:
                continue
            if " as " in entry:
                exports.add(entry.split(" as ", 1)[1].strip())
            else:
                exports.add(entry)
    return exports


def extract_js_local_imports(source: str) -> list[tuple[str, list[str]]]:
    cleaned = strip_js_comments(source)
    results: list[tuple[str, list[str]]] = []
    for m in re.finditer(
        r"\bimport\s*\{([^}]*)\}\s*from\s*['\"](\.[^'\"]+)['\"]",
        cleaned,
        re.S,
    ):
        names = []
        for tok in m.group(1).split(","):
            entry = tok.strip()
            if not entry:
                continue
            names.append(entry.split(" as ", 1)[0].strip() if " as " in entry else entry)
        results.append((m.group(2), names))
    return results


def main() -> int:
    failures: list[str] = []
    passed = 0

    def record(cond: bool, ok_msg: str, err_msg: str) -> None:
        nonlocal passed
        if cond:
            passed += 1
            print(f"  [PASS] {ok_msg}")
        else:
            failures.append(err_msg)
            print(f"  [FAIL] {err_msg}")

    print("=" * 76)
    print("NeuroVUS-Explorer — Zero-Build PWA, Schema, WCAG & Parity Verification")
    print("=" * 76)

    # 1. File Manifest & PWA Assets
    print("\n1. Verifying File Manifest, MIT 2026 License, PWA & Workflows...")
    required_files = [
        ".gitignore",
        "LICENSE",
        "assets/icon.svg",
        "manifest.webmanifest",
        "sw.js",
        "data/neuro_genes_variants.json",
        "js/neuroData.js",
        "data/exports/neuro_variants_catalog.tsv",
        "css/styles.css",
        "index.html",
        "js/variantParser.js",
        "js/brainSvgMap.js",
        "js/devTrajectoryPlot.js",
        "js/app.js",
        "scripts/sync_neuro_variants.py",
        ".github/workflows/pages.yml",
        ".github/workflows/monthly-sync.yml",
        "README.md",
        "tests/verify_neuro_vus.py",
    ]
    for rel in required_files:
        p = ROOT / rel
        record(p.is_file() and p.stat().st_size > 0, f"Present: {rel}", f"Missing or empty: {rel}")

    record((ROOT / ".nojekyll").is_file(), "Present: .nojekyll", "Missing .nojekyll")

    license_txt = (ROOT / "LICENSE").read_text(encoding="utf-8")
    record(
        "MIT License" in license_txt and "2026" in license_txt and "Dr Prajwal Ghimire" in license_txt,
        "LICENSE contains MIT 2026 Dr Prajwal Ghimire",
        "LICENSE missing MIT 2026 Dr Prajwal Ghimire",
    )

    svg_valid = False
    try:
        root_svg = ET.fromstring((ROOT / "assets/icon.svg").read_text(encoding="utf-8"))
        svg_valid = root_svg.tag.endswith("svg")
    except ET.ParseError:
        svg_valid = False
    record(svg_valid, "assets/icon.svg parses as valid SVG XML", "assets/icon.svg is invalid XML")

    manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
    record(
        manifest.get("start_url") == "./index.html"
        and manifest.get("display") == "standalone"
        and any(ic.get("src") == "./assets/icon.svg" for ic in manifest.get("icons", [])),
        "manifest.webmanifest schema & icon verified",
        "manifest.webmanifest missing start_url/standalone/icon",
    )

    sw_text = (ROOT / "sw.js").read_text(encoding="utf-8")
    expected_sw_assets = [
        "./index.html",
        "./css/styles.css",
        "./manifest.webmanifest",
        "./assets/icon.svg",
        "./data/neuro_genes_variants.json",
        "./data/exports/neuro_variants_catalog.tsv",
        "./js/neuroData.js",
        "./js/variantParser.js",
        "./js/brainSvgMap.js",
        "./js/devTrajectoryPlot.js",
        "./js/app.js",
    ]
    missing_sw_assets = [a for a in expected_sw_assets if a not in sw_text]
    record(
        not missing_sw_assets and "ignoreSearch: true" in sw_text and "fetch(event.request)" in sw_text,
        "sw.js implements Network-First + ignoreSearch fallback precaching all 11 static assets",
        f"sw.js missing ignoreSearch/network-first or assets: {missing_sw_assets}",
    )

    pages_yml = (ROOT / ".github/workflows/pages.yml").read_text(encoding="utf-8")
    record(
        "actions/checkout@v7" in pages_yml
        and "actions/setup-python@v7" in pages_yml
        and "actions/configure-pages@v6" in pages_yml
        and "actions/upload-pages-artifact@v5" in pages_yml
        and "actions/deploy-pages@v5" in pages_yml
        and "verify:" in pages_yml
        and "deploy:" in pages_yml
        and "python tests/verify_neuro_vus.py" in pages_yml,
        ".github/workflows/pages.yml defines 2-job verify -> deploy with Node 24 actions",
        ".github/workflows/pages.yml incomplete or missing Node 24 actions",
    )

    monthly_yml = (ROOT / ".github/workflows/monthly-sync.yml").read_text(encoding="utf-8")
    record(
        'cron: "0 5 1 * *"' in monthly_yml
        and "python scripts/sync_neuro_variants.py" in monthly_yml
        and "python tests/verify_neuro_vus.py" in monthly_yml
        and "actions/checkout@v7" in monthly_yml
        and "actions/deploy-pages@v5" in monthly_yml,
        ".github/workflows/monthly-sync.yml defines cron '0 5 1 * *', sync, verify & conditional deploy",
        ".github/workflows/monthly-sync.yml missing cron/sync/verify/deploy rules",
    )

    # 2. HTML5 Structure, Labels, Zero-CDN & Suite Bar
    print("\n2. Verifying HTML5 Structure, Accessible Labels & Zero-CDN Policy...")
    html_text = (ROOT / "index.html").read_text(encoding="utf-8")
    inspector = HTMLAuditor()
    inspector.feed(html_text)
    inspector.close()

    record(
        not inspector.errors and not inspector.tag_stack,
        "index.html has balanced HTML5 tags and unique DOM IDs",
        f"HTML errors={inspector.errors}, unclosed={inspector.tag_stack}",
    )
    record(
        inspector.html_attrs.get("lang") == "en" and inspector.html_attrs.get("data-theme") == "dark",
        '<html lang="en" data-theme="dark"> configured',
        "Missing lang='en' or data-theme='dark' on <html>",
    )
    record(
        "prazg-suite-bar" in inspector.classes
        and "https://prazg.github.io/" in html_text
        and "Central Observatory" in html_text
        and "theme-toggle" in inspector.ids
        and "NON-SaMD" in html_text,
        ".prazg-suite-bar (prazg.github.io · Central Observatory), #theme-toggle & Non-SaMD bar verified",
        "Missing .prazg-suite-bar, Central Observatory link, #theme-toggle, or Non-SaMD notice",
    )

    unlabeled_controls = [
        (tag, cid)
        for tag, cid in inspector.form_controls
        if not cid or cid not in inspector.labels_for
    ]
    record(
        bool(inspector.form_controls) and not unlabeled_controls,
        f"All {len(inspector.form_controls)} input/select controls have explicit <label for='...'>",
        f"Controls missing explicit <label for='...'>: {unlabeled_controls}",
    )

    ext_scripts = [s.get("src", "") for s in inspector.scripts if re.match(r"^(https?:)?//", s.get("src", ""), re.I)]
    ext_links = [l.get("href", "") for l in inspector.links if re.match(r"^(https?:)?//", l.get("href", ""), re.I)]
    ext_media = [m.get("src", "") for m in inspector.media if re.match(r"^(https?:)?//", m.get("src", ""), re.I)]
    record(
        not ext_scripts and not ext_links and not ext_media,
        "Zero external CDN scripts, stylesheets, or media in index.html",
        f"External URLs found: scripts={ext_scripts}, links={ext_links}, media={ext_media}",
    )

    broken_hashes = [
        a.get("href", "")
        for a in inspector.anchors
        if a.get("href", "").startswith("#") and len(a.get("href", "")) > 1 and a["href"][1:] not in inspector.ids
    ]
    unsafe_blanks = [
        a.get("href", "")
        for a in inspector.anchors
        if a.get("target") == "_blank" and "noopener" not in set(a.get("rel", "").split())
    ]
    record(
        not broken_hashes and not unsafe_blanks,
        "All internal #hash links and target='_blank' rel='noopener' contracts verified",
        f"broken_hashes={broken_hashes}, unsafe_blanks={unsafe_blanks}",
    )

    # 3. CSS & WCAG 2.1 AA Contrast
    print("\n3. Verifying CSS Syntax, Overflow/Responsive/Print Rules & WCAG 2.1 AA Contrast...")
    css_text = (ROOT / "css/styles.css").read_text(encoding="utf-8")
    css_clean = re.sub(r"/\*.*?\*/", "", css_text, flags=re.S)
    record(
        css_clean.count("{") == css_clean.count("}") and css_clean.count("{") > 40,
        f"css/styles.css balanced ({css_clean.count('{')} rule blocks)",
        "Unbalanced curly braces in css/styles.css",
    )
    ext_css = re.findall(r"(?:@import\s+[^;]*https?:|url\(\s*['\"]?(?:https?:)?//)", css_clean, flags=re.I)
    record(not ext_css, "Zero external @import or url() in css/styles.css", f"External CSS URLs: {ext_css}")

    req_css_tokens = [
        "overflow-x: clip;",
        "scroll-margin-top: 5.25rem;",
        "minmax(0,",
        "min-width: 0;",
        "@media (max-width: 1024px)",
        ":focus-visible",
        "@media (prefers-reduced-motion: reduce)",
        "@media print",
        ".prazg-suite-bar",
    ]
    missing_css = [tok for tok in req_css_tokens if tok not in css_clean]
    record(
        not missing_css,
        "CSS layout safety, responsive <=1024px collapse, :focus-visible, reduced-motion & print rules verified",
        f"Missing required CSS rules/tokens: {missing_css}",
    )

    dark_vars = extract_css_variables(css_clean, '[data-theme="dark"]')
    light_vars = extract_css_variables(css_clean, '[data-theme="light"]')
    record(
        dark_vars.get("--bg-primary", "").lower() == "#070d18"
        and dark_vars.get("--accent-cyan", "").lower() == "#38bdf8"
        and dark_vars.get("--accent-emerald", "").lower() == "#10b981"
        and dark_vars.get("--accent-amber", "").lower() == "#f59e0b"
        and dark_vars.get("--accent-rose", "").lower() == "#f472b6"
        and light_vars.get("--bg-primary", "").lower() == "#f6f7f9"
        and light_vars.get("--accent-cyan", "").lower() == "#0369a1",
        "Obsidian-Navy Dark & Ivory-Slate Light palette tokens match prazg.github.io exactly",
        "Dark or Light palette token mismatch",
    )

    contrast_pairs = [
        ("Dark text-primary / bg-primary", dark_vars["--text-primary"], dark_vars["--bg-primary"]),
        ("Dark text-secondary / bg-elevated", dark_vars["--text-secondary"], dark_vars["--bg-elevated"]),
        ("Dark text-muted / bg-elevated", dark_vars["--text-muted"], dark_vars["--bg-elevated"]),
        ("Dark accent-cyan / bg-elevated", dark_vars["--accent-cyan"], dark_vars["--bg-elevated"]),
        ("Dark accent-emerald-text / bg-elevated", dark_vars["--accent-emerald-text"], dark_vars["--bg-elevated"]),
        ("Dark accent-amber / bg-elevated", dark_vars["--accent-amber"], dark_vars["--bg-elevated"]),
        ("Dark accent-rose / bg-elevated", dark_vars["--accent-rose"], dark_vars["--bg-elevated"]),
        ("Dark CTA btn-primary", dark_vars["--btn-primary-text"], dark_vars["--btn-primary-bg"]),
        ("Light text-primary / bg-primary", light_vars["--text-primary"], light_vars["--bg-primary"]),
        ("Light text-secondary / bg-elevated", light_vars["--text-secondary"], light_vars["--bg-elevated"]),
        ("Light text-muted / bg-elevated", light_vars["--text-muted"], light_vars["--bg-elevated"]),
        ("Light accent-cyan / bg-elevated", light_vars["--accent-cyan"], light_vars["--bg-elevated"]),
        ("Light accent-cyan / soft", light_vars["--accent-cyan"], light_vars["--accent-cyan-soft"]),
        ("Light accent-emerald / soft", light_vars["--accent-emerald"], light_vars["--accent-emerald-soft"]),
        ("Light accent-amber / soft", light_vars["--accent-amber"], light_vars["--accent-amber-soft"]),
        ("Light accent-rose / soft", light_vars["--accent-rose"], light_vars["--accent-rose-soft"]),
        ("Light CTA btn-primary", light_vars["--btn-primary-text"], light_vars["--btn-primary-bg"]),
    ]
    low_contrast = []
    min_ratio = 99.0
    for lbl, fg, bg in contrast_pairs:
        ratio = contrast_ratio(fg, bg)
        min_ratio = min(min_ratio, ratio)
        if ratio < 4.5:
            low_contrast.append(f"{lbl}: {ratio:.2f}:1")
    record(
        not low_contrast,
        f"All {len(contrast_pairs)} WCAG 2.1 AA contrast pairs pass >= 4.5:1 (min={min_ratio:.2f}:1)",
        f"WCAG AA contrast failures: {low_contrast}",
    )

    # 4. JS Syntax, ES Module Contracts & DOM IDs
    print("\n4. Verifying JS Syntax, ES Module Contracts, Pure Logic & DOM IDs...")
    js_files = [
        "js/neuroData.js",
        "js/variantParser.js",
        "js/brainSvgMap.js",
        "js/devTrajectoryPlot.js",
        "js/app.js",
    ]
    js_texts: dict[str, str] = {}
    js_exports: dict[str, set[str]] = {}
    js_syntax_errors: list[str] = []

    for rel in js_files:
        txt = (ROOT / rel).read_text(encoding="utf-8")
        js_texts[rel] = txt
        js_syntax_errors.extend(check_js_balanced_syntax(txt, rel))
        js_exports[rel] = extract_js_exports(txt)

    record(
        not js_syntax_errors,
        f"All {len(js_files)} JS modules pass balanced syntax, string, regex & template-literal checks",
        f"JS syntax errors: {js_syntax_errors}",
    )

    import_mismatches: list[str] = []
    for rel, txt in js_texts.items():
        for target_rel, names in extract_js_local_imports(txt):
            target_key = f"js/{Path(target_rel).name}"
            missing = set(names) - js_exports.get(target_key, set())
            if missing:
                import_mismatches.append(f"{rel} imports missing {missing} from {target_key}")

    record(
        not import_mismatches,
        "All ES module imports/exports across js/*.js resolve cleanly",
        f"ES module import mismatches: {import_mismatches}",
    )

    parser_src = strip_js_comments(js_texts["js/variantParser.js"])
    record(
        "document." not in parser_src and "window." not in parser_src and "eval(" not in parser_src,
        "js/variantParser.js is 100% pure logic (zero DOM access, zero eval)",
        "js/variantParser.js contains forbidden DOM or eval references",
    )

    app_dom_ids = set(re.findall(r"getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)", js_texts["js/app.js"]))
    missing_dom = app_dom_ids - inspector.ids
    record(
        bool(app_dom_ids) and not missing_dom,
        f"All {len(app_dom_ids)} getElementById(...) targets in js/app.js exist in index.html",
        f"Missing DOM IDs referenced by js/app.js: {sorted(missing_dom)}",
    )

    # 5. Canonical Data, Sync Parity & Biological Benchmarks
    print("\n5. Verifying JSON/JS/TSV Parity & Neurogenetic Knowledge Base Benchmarks...")
    sync_check = subprocess.run(
        [sys.executable, str(ROOT / "scripts/sync_neuro_variants.py"), "--check"],
        capture_output=True,
        text=True,
        check=False,
    )
    record(
        sync_check.returncode == 0,
        "scripts/sync_neuro_variants.py --check passed (JSON == js/neuroData.js == TSV)",
        f"Sync check failed: {sync_check.stdout} {sync_check.stderr}",
    )

    sync_script_txt = (ROOT / "scripts/sync_neuro_variants.py").read_text(encoding="utf-8")
    record(
        "if fetched_count == 0:" in sync_script_txt and "0.35" in sync_script_txt,
        "sync_neuro_variants.py enforces 0.35s ClinVar rate limit & fetched == 0 wipeout guard",
        "sync_neuro_variants.py missing rate limit or wipeout guard",
    )

    data: dict[str, Any] = json.loads((ROOT / "data/neuro_genes_variants.json").read_text(encoding="utf-8"))
    regions = data.get("brainRegions", [])
    gtex_names = [r["name"] for r in regions if r.get("isGtex")]
    all_region_names = [r["name"] for r in regions]
    thalamus_entries = [r for r in regions if r["name"] == "Thalamus"]
    record(
        len(gtex_names) == 13
        and gtex_names == EXPECTED_GTEX_REGIONS
        and len(regions) == 14
        and all_region_names == EXPECTED_ALL_REGIONS
        and len(thalamus_entries) == 1
        and not thalamus_entries[0]["isGtex"]
        and "HPA / BrainSpan" in thalamus_entries[0]["source"],
        "13 GTEx v8 brain regions + Thalamus [HPA / BrainSpan] (14 total) verified",
        f"Region mismatch: gtex={len(gtex_names)}, all={all_region_names}",
    )

    stages = [s["label"] for s in data.get("developmentalStages", [])]
    record(
        len(stages) == 9 and stages == EXPECTED_BRAINSPAN_STAGES,
        "9 BrainSpan developmental stages (8–12 PCW through 40+ yr) verified",
        f"Stages mismatch: {stages}",
    )

    domains = [d["name"] for d in data.get("domains", [])]
    record(
        len(domains) == 5 and domains == EXPECTED_DOMAINS,
        "5 Disease Domain Presets verified",
        f"Domains mismatch: {domains}",
    )

    genes = data.get("genes", [])
    genes_by_sym = {g["symbol"]: g for g in genes}
    record(
        len(genes) == 14 and [g["symbol"] for g in genes] == EXPECTED_GENES,
        "14 exact neurogenetic & brain-mosaic genes verified",
        f"Genes mismatch: {[g['symbol'] for g in genes]}",
    )

    mtor = genes_by_sym["MTOR"]
    plp1 = genes_by_sym["PLP1"]
    plp1_wm = plp1["brainSpanTrajectory"]["series"]["whiteMatterSpinal"]
    expr_math_errors: list[str] = []
    for g in genes:
        for reg_name in EXPECTED_ALL_REGIONS:
            datum = g["expressionByRegion"].get(reg_name)
            if not datum:
                expr_math_errors.append(f"{g['symbol']} missing {reg_name}")
                continue
            expected_log2 = round(math.log2(datum["rnaTpm"] + 1.0), 2)
            if abs(datum["log2TpmPlus1"] - expected_log2) > 0.011:
                expr_math_errors.append(f"{g['symbol']} {reg_name} log2 mismatch")
        for ser_name in ("neocortex", "cerebellum", "striatum", "whiteMatterSpinal"):
            if len(g["brainSpanTrajectory"]["series"].get(ser_name, [])) != 9:
                expr_math_errors.append(f"{g['symbol']} BrainSpan {ser_name} != 9 stages")

    record(
        mtor["chrom"] == "chr1"
        and mtor["start"] == 11106535
        and mtor["end"] == 11262556
        and mtor["strand"] == "-"
        and mtor["transcript"] == "NM_004958.4"
        and mtor["constraint"]["pli"] == 1.0
        and mtor["constraint"]["loeuf"] == 0.14
        and mtor["constraint"]["misZ"] == 6.12
        and plp1_wm[2] < plp1_wm[3] < plp1_wm[4]
        and (plp1_wm[4] - plp1_wm[2]) >= 6.0
        and not expr_math_errors,
        "MTOR GRCh38/constraint constants, PLP1 postnatal myelination surge (24–37 PCW -> 2–5 yr), & 14x14 log2 math verified",
        f"Gene data integrity error: expr_errors={expr_math_errors}, plp1_wm={plp1_wm}",
    )

    variants = data.get("variants", [])
    vars_by_id = {v["id"]: v for v in variants}
    coord_errors: list[str] = []
    for v in variants:
        g = genes_by_sym.get(v["gene"])
        if not g or v["chrom"] != g["chrom"] or not (g["start"] <= v["pos"] <= g["end"]):
            coord_errors.append(v["id"])

    pinned_ok = (
        vars_by_id.get("var-mtor-s2215f", {}).get("grch38Coord") == "chr1:11124516:G>A"
        and vars_by_id.get("var-mtor-s2215y", {}).get("grch38Coord") == "chr1:11124516:G>T"
        and vars_by_id.get("var-gfap-r239c", {}).get("grch38Coord") == "chr17:44913334:G>A"
        and vars_by_id.get("var-gfap-r239c", {}).get("rsid") == "rs63750537"
        and vars_by_id.get("var-psen1-e280a", {}).get("grch38Coord") == "chr14:73198100:A>C"
        and vars_by_id.get("var-psen1-e280a", {}).get("rsid") == "rs63750231"
        and vars_by_id.get("var-tardbp-m337v", {}).get("grch38Coord") == "chr1:11022418:A>G"
        and vars_by_id.get("var-tardbp-m337v", {}).get("rsid") == "rs121909322"
        and vars_by_id.get("var-mapt-ivs10", {}).get("grch38Coord") == "chr17:46010418:C>T"
        and vars_by_id.get("var-mapt-ivs10", {}).get("rsid") == "rs63751011"
        and vars_by_id.get("var-arsa-n352s", {}).get("rsid") == "rs2071421"
        and "pseudodeficiency" in vars_by_id.get("var-arsa-n352s", {}).get("clinicalSignificance", "").lower()
    )
    record(
        len(variants) == 18 and not coord_errors and pinned_ok,
        "18 benchmark variants, all parent gene GRCh38 boundaries, pinned hotspots & ARSA pseudodeficiency verified",
        f"Variant checks failed: count={len(variants)}, coord_errors={coord_errors}, pinned_ok={pinned_ok}",
    )

    pmids = {r["pmid"] for r in data.get("references", [])}
    record(
        pmids == EXPECTED_PMIDS,
        f"All 6 verified PMIDs present: {sorted(pmids)}",
        f"PMID mismatch: {pmids} != {EXPECTED_PMIDS}",
    )

    print("\n" + "=" * 76)
    if failures:
        print(f"VERIFICATION FAILED: {len(failures)} check(s) failed, {passed} passed.")
        for i, msg in enumerate(failures, 1):
            print(f"  {i}. {msg}")
        return 1

    print(f"VERIFICATION PASSED: 100% ({passed}/{passed} checks succeeded).")
    print("=" * 76)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
