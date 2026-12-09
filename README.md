# NeuroVUS-Explorer

**Brain Gene Expression, Developmental Trajectory & Mosaic/VUS Triage Observatory**  
Part of the [PrazG Open-Science & Clinical AI Observatory](https://prazg.github.io/) by **Dr Prajwal Ghimire** (`MIT License 2026`).

> **Non-SaMD & Zero-PHI Notice:** For research and educational use only — not a certified clinical diagnostic device. Zero patient-identifying information (PHI) is stored or uploaded; all parsing, SQL filtering, SVG rendering, and Markdown/TSV/JSON report generation execute **100% locally in your browser** (with full offline PWA caching).

---

## Core Capabilities

1. **GRCh38 Omnibox & Interval Resolver (`js/variantParser.js`)**
   - Resolves gene symbols (`MTOR`, `DEPDC5`, `SCN1A`, etc.), dbSNP rsIDs (`rs63750537`, `rs2071421`, `rs63751011`), HGVS `p.`/`c.` strings (`p.Ser2215Phe`, `c.6644C>T`, `IVS10+16C>T`), mosaic hotspots (`L1460P`), and GRCh38 coordinates (`chr1:11124516:G>A`).
   - **Novel GRCh38 Coordinate Mapping:** Any coordinate falling within one of the 14 indexed gene intervals automatically resolves to that gene's anatomical expression profile, BrainSpan developmental trajectory, HPA cellular specificity, and constraint/mosaicism triage.

2. **Interactive Sagittal + Striatal Cutaway Human Brain Atlas (`js/brainSvgMap.js`)**
   - Displays **14 anatomical brain regions**: **13 GTEx v8 brain regions** (`Frontal Cortex BA9`, `Anterior Cingulate BA24`, `Cortex`, `Hippocampus`, `Amygdala`, `Caudate`, `Putamen`, `Nucleus Accumbens`, `Hypothalamus`, `Substantia Nigra`, `Cerebellar Hemisphere`, `Cerebellum`, `Spinal Cord C1`) plus **`Thalamus` [HPA / BrainSpan]** (explicitly distinguished via hatched SVG overlay and provenance badge).
   - Dynamic metric switcher across **GTEx Brain RNA (`log2 TPM+1`)**, **HPA Brain Protein (`High/Medium/Low`)**, and **Brain eQTL / sQTL `|NES|`**.

3. **BrainSpan Prenatal-to-Adult Developmental Trajectory (`js/devTrajectoryPlot.js`)**
   - Plots **9 BrainSpan developmental stages** (`8–12 PCW` through `40+ yr`) across 4 anatomical lineages (`Neocortex`, `Cerebellum`, `Striatum / Subcortical`, `White Matter / Spinal`) with a vertical **`Birth`** landmark and peak vulnerability epoch badge (highlighting `PLP1`'s dramatic `24–37 PCW -> 2–5 yr` postnatal myelination surge and `SCN1A` poison-exon `20N` developmental switch).

4. **gnomAD v4 Constraint, Brain eQTL/sQTL & Somatic-Mosaicism Triage**
   - Surfaces `pLI`, `LOEUF`, and missense `Z` alongside high-stakes neurogenetic diagnostic traps:
     - Why **peripheral blood VAF = 0%** does not exclude `MTOR`, `PIK3CA`, `SLC35A2`, or two-hit `DEPDC5` FCD II / MOGHE / HME.
     - **`ARSA` `p.Asn352Ser` (`rs2071421`) pseudodeficiency trap** lowering enzyme activity without causing metachromatic leukodystrophy.
     - **`SCN1A` intron 20 poison-exon `20N`** deep-intronic splicing variants missed by routine exome sequencing.
     - **`MAPT` `IVS10+16C>T` (`rs63751011`)** exon 10 `4R/3R` sQTL locus (`|NES| = 0.84`).

5. **In-Browser SQL Variant Filter & Report Export**
   - Query all **18 curated benchmark variants** across **14 genes** and **5 Disease Domain Presets** (*FCD II Mosaic mTOR*, *Leukodystrophies*, *ALS / FTD*, *Early-Onset Dementia*, *Epileptic Encephalopathies*) using a safe local SQL `WHERE` / `ORDER BY` engine.
   - Export filtered TSV (`neuro_variants_catalog.tsv`), active JSON, Markdown Triage Reports, or print-ready B&W summaries (`@media print`).

---

## Automated Monthly ClinVar Sync & Offline Regeneration

- **Canonical Dataset:** `data/neuro_genes_variants.json`
- **Generated Mirrors:** `js/neuroData.js` (ES module exporting `NEURO_VUS_DATA`) & `data/exports/neuro_variants_catalog.tsv`
- **Sync Script (`scripts/sync_neuro_variants.py`):**
  - `python scripts/sync_neuro_variants.py` — Live NCBI ClinVar E-utilities (`esearch.fcgi` + `esummary.fcgi`) sync with `0.35s` rate limiting and strict wipeout protection (`fetched == 0` aborts safely without touching existing files).
  - `python scripts/sync_neuro_variants.py --regenerate-only` — Deterministic offline rebuild of `js/neuroData.js` and `data/exports/neuro_variants_catalog.tsv`.
  - `python scripts/sync_neuro_variants.py --check` — Verifies canonical JSON, ES module, and TSV parity.
- **GitHub Actions:**
  - `.github/workflows/pages.yml` — Verifies sync parity + runs `tests/verify_neuro_vus.py` before deploying `_site/` to GitHub Pages.
  - `.github/workflows/monthly-sync.yml` — Scheduled monthly (`cron: "0 5 1 * *"`) ClinVar refresh, verification, conditional commit, and redeploy.

---

## Primary Literature References (6 Verified PMIDs)

- **PMID: 32913098** — GTEx Consortium (*Science*, 2020): 13 GTEx v8 brain regions, TPM, eQTL & sQTL.
- **PMID: 22031440** — Kang et al. (*Nature*, 2011): BrainSpan spatio-temporal human brain transcriptome.
- **PMID: 32139519** — Sjöstedt et al. (*Science*, 2020): Human Protein Atlas (HPA) Brain Atlas.
- **PMID: 32461654** — Karczewski et al. (*Nature*, 2020): gnomAD mutational constraint framework.
- **PMID: 38057664** — Chen et al. (*Nature*, 2024): gnomAD v4 genomic mutational constraint map.
- **PMID: 31444548** — Baldassari et al. (*Acta Neuropathol*, 2019): Focal cortical dysplasia brain-mosaic genetics.

---

## Verification

Run the zero-dependency Python 3.12 verification suite locally:

```bash
python scripts/sync_neuro_variants.py --check
python tests/verify_neuro_vus.py
```
