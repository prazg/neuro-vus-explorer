#!/usr/bin/env python3
"""
NeuroVUS-Explorer — Canonical Dataset Sync, ES Module & TSV Generator

Zero external dependencies (Python 3.12 standard library only).

Modes:
  python scripts/sync_neuro_variants.py
      Live NCBI ClinVar E-utilities sync (esearch.fcgi + esummary.fcgi) with
      0.35s NCBI rate-limiting and strict offline/wipeout guard (if fetched == 0,
      aborts safely without altering existing files).
  python scripts/sync_neuro_variants.py --regenerate-only
      Offline regeneration of js/neuroData.js and data/exports/neuro_variants_catalog.tsv
      from canonical data/neuro_genes_variants.json.
  python scripts/sync_neuro_variants.py --check
      Deterministic parity check verifying js/neuroData.js and
      data/exports/neuro_variants_catalog.tsv match data/neuro_genes_variants.json.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_JSON_PATH = ROOT / "data" / "neuro_genes_variants.json"
JS_MODULE_PATH = ROOT / "js" / "neuroData.js"
TSV_EXPORT_PATH = ROOT / "data" / "exports" / "neuro_variants_catalog.tsv"

EUTILS_BASE = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils"
USER_AGENT = (
    "neuro-vus-explorer-sync/1.0 "
    "(+https://prazg.github.io/neuro-vus-explorer/; mailto:prajwal.ghimire@crick.ac.uk)"
)
RATE_LIMIT_SECONDS = 0.35

TSV_COLUMNS = [
    "variant_id",
    "gene",
    "domain",
    "hgvs_p",
    "hgvs_c",
    "transcript",
    "chrom",
    "pos",
    "ref",
    "alt",
    "grch38_coord",
    "rsid",
    "clinvar_variation_id",
    "clinical_significance",
    "review_stars",
    "review_status",
    "is_mosaic",
    "vaf_range",
    "sqtl_flag",
    "qtl_nes",
    "qtl_signal",
    "pli",
    "loeuf",
    "mis_z",
]

REVIEW_STATUS_TO_STARS = {
    "practice guideline": 4,
    "reviewed by expert panel": 3,
    "criteria provided, multiple submitters, no conflicts": 2,
    "criteria provided, conflicting classifications": 1,
    "criteria provided, single submitter": 1,
    "no assertion for the individual variant": 0,
    "no assertion criteria provided": 0,
    "no assertion provided": 0,
}


def review_status_to_stars(status: str, fallback: int = 1) -> int:
    normalized = (status or "").strip().lower()
    for key, stars in REVIEW_STATUS_TO_STARS.items():
        if key in normalized:
            return stars
    return fallback


def http_get_json(url: str, timeout: int = 20) -> dict[str, Any]:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read().decode("utf-8")
    return json.loads(raw)


def build_clinvar_search_terms(variant: dict[str, Any]) -> list[str]:
    terms: list[str] = []
    rsid = (variant.get("rsid") or "").strip()
    clinvar_id = str(variant.get("clinvarVariationId") or "").strip()
    gene = (variant.get("gene") or "").strip()
    hgvs_c = (variant.get("hgvsC") or "").strip()

    if clinvar_id and clinvar_id.isdigit():
        terms.append(f"{clinvar_id}[uid]")
    if rsid and gene:
        terms.append(f"{rsid}[rs] AND {gene}[gene]")
    elif rsid:
        terms.append(f"{rsid}[rs]")
    if gene and hgvs_c and not hgvs_c.startswith("IVS"):
        clean_c = hgvs_c.split(" ")[0]
        terms.append(f"{gene}[gene] AND {clean_c}")
    return terms


def _doc_matches_variant(doc: dict[str, Any], variant: dict[str, Any]) -> bool:
    gene = (variant.get("gene") or "").strip().upper()
    if not gene:
        return True
    doc_genes = {
        (g.get("symbol") or "").strip().upper()
        for g in (doc.get("genes") or [])
        if isinstance(g, dict)
    }
    title = (doc.get("title") or "").upper()
    return gene in doc_genes or f"({gene})" in title


def _extract_summary_fields(uid: str, doc: dict[str, Any], variant: dict[str, Any]) -> dict[str, Any] | None:
    if not _doc_matches_variant(doc, variant):
        return None
    germline = doc.get("germline_classification") or doc.get("clinical_significance") or {}
    desc = (germline.get("description") or "").strip()
    rev = (germline.get("review_status") or "").strip()
    if not desc:
        return None
    return {
        "clinvarVariationId": uid,
        "clinicalSignificance": desc,
        "reviewStatus": rev,
        "reviewStars": review_status_to_stars(rev, fallback=int(variant.get("reviewStars", 1))),
    }


def fetch_clinvar_summary(variant: dict[str, Any]) -> dict[str, Any] | None:
    clinvar_id = str(variant.get("clinvarVariationId") or "").strip()
    if clinvar_id and clinvar_id.isdigit():
        time.sleep(RATE_LIMIT_SECONDS)
        direct_url = (
            f"{EUTILS_BASE}/esummary.fcgi?"
            + urllib.parse.urlencode(
                {
                    "db": "clinvar",
                    "retmode": "json",
                    "id": clinvar_id,
                }
            )
        )
        try:
            direct_res = http_get_json(direct_url)
            direct_doc = (direct_res.get("result") or {}).get(clinvar_id)
            if isinstance(direct_doc, dict):
                parsed = _extract_summary_fields(clinvar_id, direct_doc, variant)
                if parsed:
                    return parsed
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError):
            pass

    terms = build_clinvar_search_terms(variant)
    for term in terms:
        time.sleep(RATE_LIMIT_SECONDS)
        search_url = (
            f"{EUTILS_BASE}/esearch.fcgi?"
            + urllib.parse.urlencode(
                {
                    "db": "clinvar",
                    "retmode": "json",
                    "retmax": "3",
                    "term": term,
                }
            )
        )
        try:
            search_res = http_get_json(search_url)
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError):
            continue

        id_list = (search_res.get("esearchresult") or {}).get("idlist") or []
        if not id_list:
            continue

        uid = str(id_list[0]).strip()
        if not uid:
            continue

        time.sleep(RATE_LIMIT_SECONDS)
        summary_url = (
            f"{EUTILS_BASE}/esummary.fcgi?"
            + urllib.parse.urlencode(
                {
                    "db": "clinvar",
                    "retmode": "json",
                    "id": uid,
                }
            )
        )
        try:
            summary_res = http_get_json(summary_url)
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError):
            continue

        doc = (summary_res.get("result") or {}).get(uid)
        if not isinstance(doc, dict):
            continue

        parsed = _extract_summary_fields(uid, doc, variant)
        if parsed:
            return parsed
    return None


def build_js_module_text(data: dict[str, Any]) -> str:
    header = (
        "/**\n"
        " * Auto-generated NeuroVUS-Explorer Knowledge Base ES Module Mirror\n"
        " * Canonical Source: data/neuro_genes_variants.json\n"
        " * Monthly Sync: .github/workflows/monthly-sync.yml (cron: 0 5 1 * *)\n"
        " *\n"
        " * Do not hand-edit; run `python scripts/sync_neuro_variants.py --regenerate-only`\n"
        " * to regenerate deterministically from canonical JSON.\n"
        " */\n\n"
    )
    payload = json.dumps(data, indent=2, ensure_ascii=False)
    return f"{header}export const NEURO_VUS_DATA = {payload};\n"


def _tsv_cell(value: Any) -> str:
    text = str("" if value is None else value)
    return text.replace("\t", " ").replace("\r", " ").replace("\n", " ").strip()


def build_tsv_text(data: dict[str, Any]) -> str:
    domains_by_id = {d["id"]: d["name"] for d in data.get("domains", [])}
    genes_by_symbol = {g["symbol"]: g for g in data.get("genes", [])}

    lines = ["\t".join(TSV_COLUMNS)]
    for var in data.get("variants", []):
        gene = genes_by_symbol.get(var["gene"], {})
        constraint = gene.get("constraint", {})
        row = [
            var.get("id", ""),
            var.get("gene", ""),
            domains_by_id.get(var.get("domainId", ""), var.get("domainId", "")),
            var.get("hgvsP", ""),
            var.get("hgvsC", ""),
            var.get("transcript", gene.get("transcript", "")),
            var.get("chrom", ""),
            var.get("pos", ""),
            var.get("ref", ""),
            var.get("alt", ""),
            var.get("grch38Coord", ""),
            var.get("rsid", ""),
            var.get("clinvarVariationId", ""),
            var.get("clinicalSignificance", ""),
            var.get("reviewStars", ""),
            var.get("reviewStatus", ""),
            "true" if var.get("isMosaic") else "false",
            var.get("vafRange", ""),
            "true" if var.get("sqtlFlag") else "false",
            var.get("qtlNes", 0),
            var.get("qtlSignal", ""),
            constraint.get("pli", ""),
            constraint.get("loeuf", ""),
            constraint.get("misZ", ""),
        ]
        lines.append("\t".join(_tsv_cell(cell) for cell in row))
    return "\n".join(lines) + "\n"


def write_generated_artifacts(data: dict[str, Any]) -> None:
    JS_MODULE_PATH.parent.mkdir(parents=True, exist_ok=True)
    JS_MODULE_PATH.write_text(build_js_module_text(data), encoding="utf-8")

    TSV_EXPORT_PATH.parent.mkdir(parents=True, exist_ok=True)
    TSV_EXPORT_PATH.write_text(build_tsv_text(data), encoding="utf-8")


def check_parity(data: dict[str, Any]) -> int:
    errors: list[str] = []
    expected_js = build_js_module_text(data)
    expected_tsv = build_tsv_text(data)

    if not JS_MODULE_PATH.is_file():
        errors.append(f"Missing {JS_MODULE_PATH.relative_to(ROOT)}")
    else:
        actual_js = JS_MODULE_PATH.read_text(encoding="utf-8")
        if actual_js != expected_js:
            errors.append(
                f"{JS_MODULE_PATH.relative_to(ROOT)} is out of sync with data/neuro_genes_variants.json"
            )

    if not TSV_EXPORT_PATH.is_file():
        errors.append(f"Missing {TSV_EXPORT_PATH.relative_to(ROOT)}")
    else:
        actual_tsv = TSV_EXPORT_PATH.read_text(encoding="utf-8")
        if actual_tsv != expected_tsv:
            errors.append(
                f"{TSV_EXPORT_PATH.relative_to(ROOT)} is out of sync with data/neuro_genes_variants.json"
            )

    if errors:
        for err in errors:
            print(f"[FAIL] {err}", file=sys.stderr)
        return 1

    print("[PASS] Canonical JSON, js/neuroData.js, and data/exports/neuro_variants_catalog.tsv are 100% synced.")
    return 0


def run_live_sync(data: dict[str, Any]) -> int:
    variants = data.get("variants", [])
    fetched_count = 0
    updated_count = 0

    print(f"Starting NCBI ClinVar E-utilities sync across {len(variants)} curated variants...")
    for var in variants:
        summary = fetch_clinvar_summary(var)
        if summary is None:
            continue
        fetched_count += 1

        # Preserve curated domain-specific nuance (e.g. pseudodeficiency / somatic / 20N)
        # while refreshing ClinVar accession, review stars, and raw ClinVar label.
        var["clinvarRawClassification"] = summary["clinicalSignificance"]
        if not var.get("clinvarVariationId"):
            var["clinvarVariationId"] = summary["clinvarVariationId"]
        if summary["reviewStatus"]:
            var["reviewStatus"] = summary["reviewStatus"]
        var["reviewStars"] = summary["reviewStars"]
        if var.get("allowLiveSignificanceOverwrite", True):
            if "pseudodeficiency" not in var.get("clinicalSignificance", "").lower() and "20N" not in var.get("clinicalSignificance", ""):
                var["clinicalSignificance"] = summary["clinicalSignificance"]
        updated_count += 1

    # Strict offline / wipeout guard: never overwrite files if upstream returned 0 records
    if fetched_count == 0:
        print(
            "[ABORT] ClinVar live fetch returned 0 records (offline or API unavailable). "
            "Existing dataset preserved untouched.",
            file=sys.stderr,
        )
        return 1

    now_utc = dt.datetime.now(dt.timezone.utc)
    meta = data.setdefault("metadata", {})
    meta["lastSynced"] = now_utc.strftime("%Y-%m-%dT%H:%M:%SZ")
    meta["lastSyncedDisplay"] = now_utc.strftime("%d %b %Y")
    source_status = meta.setdefault("sourceStatus", {})
    source_status["ClinVar"] = {
        "ok": True,
        "mode": "live-eutils",
        "fetchedVariants": fetched_count,
        "updatedVariants": updated_count,
        "endpoint": EUTILS_BASE,
    }

    DATA_JSON_PATH.write_text(
        json.dumps(data, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    write_generated_artifacts(data)
    print(
        f"[DONE] Synced {fetched_count}/{len(variants)} variants from ClinVar "
        f"(updated={updated_count}, lastSynced={meta['lastSynced']})."
    )
    return 0


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Sync NeuroVUS-Explorer ClinVar annotations and regenerate ES module + TSV exports."
    )
    mode_group = parser.add_mutually_exclusive_group()
    mode_group.add_argument(
        "--regenerate-only",
        action="store_true",
        help="Offline rebuild of js/neuroData.js and data/exports/neuro_variants_catalog.tsv from canonical JSON.",
    )
    mode_group.add_argument(
        "--check",
        action="store_true",
        help="Verify js/neuroData.js and TSV catalog match canonical JSON without modifying files.",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    if not DATA_JSON_PATH.is_file():
        print(f"[ERROR] Canonical dataset missing: {DATA_JSON_PATH}", file=sys.stderr)
        return 1

    data = json.loads(DATA_JSON_PATH.read_text(encoding="utf-8"))

    if args.check:
        return check_parity(data)
    if args.regenerate_only:
        write_generated_artifacts(data)
        print("[DONE] Offline regeneration completed: js/neuroData.js and data/exports/neuro_variants_catalog.tsv.")
        return 0
    return run_live_sync(data)


if __name__ == "__main__":
    raise SystemExit(main())
